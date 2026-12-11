"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { changeEvent, erase, hasData, inspect, keyFor, legacyKeys, persist, underLock } from "../../lib/privacy/browser-store";
import type { Days, Saved, Stamp, Tool } from "../../lib/privacy/browser-store";

const memory = "현재 화면에서만 진행 중";
type Settings = { ready: boolean; days: Days | 0; expires: number; legacy: boolean; dirty: boolean; message: string; epoch: number };

export function usePrivateAssessment<T>(tool: Tool, initial: (date?: string) => T, parse: (text: string) => T) {
  const [state, setState] = useState<T>(() => initial(""));
  const [view, setView] = useState<Settings>({ ready: false, days: 0, expires: 0, legacy: false, dirty: false, message: memory, epoch: 0 });
  const data = useRef(state);
  const current = useRef(view);
  const revision = useRef<string | null>(null);
  const mounted = useRef(false);
  const edits = useRef(0);
  const pending = useRef(0);

  const status = useCallback((patch: Partial<Settings>) => {
    current.current = { ...current.current, ...patch };
    if (mounted.current) setView(current.current);
  }, []);
  const show = useCallback((next: T) => {
    data.current = next;
    if (mounted.current) setState(next);
  }, []);
  const adopt = useCallback((entry: Stamp | Saved | null, first: boolean) => {
    const active = hasData(entry);
    const next = active ? parse(JSON.stringify(entry.data)) : initial();
    revision.current = entry?.revision ?? null;
    show(next);
    status({ ready: true, epoch: current.current.epoch + 1, dirty: false,
      days: active ? entry.days : 0, expires: active ? entry.expiresAt : 0,
      legacy: !entry && localStorage.getItem(legacyKeys[tool]) !== null,
      message: active ? (first ? "동의한 기간 내 저장본을 복원했습니다." : "다른 탭의 최신 저장본을 반영했습니다.") :
        (first ? memory : "삭제 또는 만료되어 저장을 해제했습니다.") });
  }, [initial, parse, show, status, tool]);
  const problem = useCallback(() => {
    status({ ready: true, days: 0, expires: 0, dirty: current.current.dirty, epoch: current.current.epoch + 1,
      message: "저장소에 접근하거나 저장본을 확인할 수 없습니다. 화면 입력을 백업할 수 있습니다." });
  }, [status]);

  useEffect(() => {
    mounted.current = true;
    let disposed = false;
    const sync = () => {
      void underLock(tool, () => {
        if (disposed) return;
        const entry = inspect(tool);
        if (!current.current.ready || (entry?.revision ?? null) !== revision.current) {
          // A memory-only draft does not opt in just because a different tab did.
          if (current.current.ready && !current.current.days && current.current.dirty && hasData(entry)) {
            revision.current = entry.revision;
            status({ epoch: current.current.epoch + 1, message: "다른 탭에 저장본이 있습니다. 현재 입력은 메모리에 유지합니다." });
          } else adopt(entry, !current.current.ready);
        } else if (!entry) status({ legacy: localStorage.getItem(legacyKeys[tool]) !== null });
      }).catch(() => { if (!disposed) { if (!current.current.ready) show(initial()); problem(); } });
    };
    const storage = (e: StorageEvent) => { if (!e.key || e.key === keyFor(tool) || e.key === legacyKeys[tool]) sync(); };
    const local = (e: Event) => { if ((e as CustomEvent).detail === tool) sync(); };
    const visible = () => { if (document.visibilityState === "visible") sync(); };
    sync();
    window.addEventListener("storage", storage);
    window.addEventListener(changeEvent, local);
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", sync);
    document.addEventListener("visibilitychange", visible);
    return () => { disposed = true; mounted.current = false;
      window.removeEventListener("storage", storage); window.removeEventListener(changeEvent, local);
      window.removeEventListener("focus", sync); window.removeEventListener("pageshow", sync);
      document.removeEventListener("visibilitychange", visible);
    };
  }, [tool, initial, adopt, problem, show, status]);

  useEffect(() => {
    if (!view.expires) return;
    let timer: number;
    const schedule = () => {
      const remaining = view.expires - Date.now();
      if (remaining <= 0) window.dispatchEvent(new CustomEvent(changeEvent, { detail: tool }));
      else timer = window.setTimeout(schedule, Math.min(remaining + 1, 2_147_000_000));
    };
    schedule();
    return () => clearTimeout(timer);
  }, [tool, view.expires, view.epoch]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (current.current.dirty || pending.current) { e.preventDefault(); e.returnValue = true; }
    };
    const navigate = (e: MouseEvent) => {
      const link = (e.target as Element)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!current.current.dirty || !link || link.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (new URL(link.href).origin === location.origin && new URL(link.href).pathname !== location.pathname &&
          !window.confirm("이 페이지를 떠나면 저장하지 않은 점검 입력이 사라집니다. 이동할까요?")) {
        e.preventDefault(); e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", warn); document.addEventListener("click", navigate, true);
    return () => { window.removeEventListener("beforeunload", warn); document.removeEventListener("click", navigate, true); };
  }, []);

  function guarded(work: (entry: Stamp | Saved | null) => void) {
    const epoch = view.epoch;
    pending.current++;
    return underLock(tool, () => {
      if (epoch !== current.current.epoch) return;
      const entry = inspect(tool);
      if ((entry?.revision ?? null) !== revision.current) { adopt(entry, false); return; }
      work(entry);
    }).catch(problem).finally(() => { pending.current--; });
  }
  function update(next: T | ((previous: T) => T)) {
    if (!current.current.ready || current.current.epoch !== view.epoch) return false;
    const value = typeof next === "function" ? (next as (p: T) => T)(data.current) : next;
    const sequence = ++edits.current;
    show(value); status({ dirty: true, message: current.current.days ? "저장 중…" : memory });
    if (current.current.days) void guarded(entry => {
      if (!hasData(entry)) { adopt(entry, false); return; }
      if (sequence !== edits.current) return;
      const saved = persist(tool, value, entry.days, entry.savedAt, entry.expiresAt);
      revision.current = saved.revision;
      status({ dirty: false, message: "이 브라우저에 저장했습니다." });
    });
    return true;
  }
  function enable(days: Days, migrate = false) {
    return guarded(entry => {
      const old = localStorage.getItem(legacyKeys[tool]);
      if (old !== null && !migrate) { status({ legacy: true, message: "먼저 이전 저장본의 처리 방법을 선택하세요." }); return; }
      if (hasData(entry) && !current.current.days) { adopt(entry, false); return; }
      const value = migrate && old !== null ? parse(old) : data.current;
      const saved = persist(tool, value, days);
      revision.current = saved.revision; show(value);
      status({ ready: true, epoch: current.current.epoch + 1, days, expires: saved.expiresAt,
        dirty: false, legacy: false, message: "선택한 기간 동안 이 브라우저에 저장합니다." });
    });
  }
  function remove(reset: boolean) {
    ++edits.current;
    status({ epoch: current.current.epoch + 1 });
    return underLock(tool, () => {
      const stamp = erase(tool);
      revision.current = stamp.revision;
      if (reset) show(initial());
      status({ days: 0, expires: 0, legacy: false, dirty: !reset,
        message: reset ? "현재 점검을 초기화하고 저장본 삭제를 확인했습니다." : "저장본 삭제를 확인했습니다. 현재 화면 입력은 유지됩니다." });
    }).catch(() => {
      if (reset) show(initial());
      problem();
    });
  }
  function loadLegacy() {
    return guarded(() => {
      const old = localStorage.getItem(legacyKeys[tool]);
      if (old === null) return;
      const value = parse(old);
      revision.current = erase(tool).revision;
      show(value);
      status({ days: 0, expires: 0, dirty: true, legacy: false, epoch: current.current.epoch + 1,
        message: "이전 점검을 현재 화면으로 옮기고 이전 저장본을 삭제했습니다." });
    });
  }
  return { tool, state, view, update, enable, remove, loadLegacy, message: (message: string) => status({ message }) };
}
