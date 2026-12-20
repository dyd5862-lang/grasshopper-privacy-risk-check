// A single replacement changes the data and its revision atomically. All participating tabs
// use the same origin-scoped lock for reads that purge expiry, writes and erasure.
export const legacyKeys = {
  emergency: "grasshopper-emergency-check-v1",
  risk: "privacy-risk-self-check-v1",
  safeguards: "grasshopper-safeguards-check-v1",
  "ai-hacking": "grasshopper-ai-hacking-check-v1",
} as const;
export type Tool = keyof typeof legacyKeys;
export type Days = 1 | 7 | 30;
export const tools = Object.keys(legacyKeys) as Tool[];
export const day = 86_400_000;
export const keyFor = (tool: Tool) => legacyKeys[tool].replace(/-v1$/, "-v2");
const noticeKey = (tool: Tool) => keyFor(tool) + "-legacy-notice";
export const changeEvent = "grasshopper-assessment-storage";
export type Stamp = { version: 2; revision: string };
export type Saved = Stamp & { savedAt: number; expiresAt: number; days: Days; data: unknown };

export function underLock<T>(tool: Tool, action: () => T): Promise<T> {
  if (!navigator.locks) return Promise.reject(new Error("브라우저의 안전한 탭 간 저장 기능을 사용할 수 없습니다."));
  return navigator.locks.request(keyFor(tool), action);
}

function retireOld(tool: Tool) {
  localStorage.removeItem(legacyKeys[tool]);
  localStorage.removeItem(noticeKey(tool));
  for (const key of [legacyKeys[tool], keyFor(tool)]) sessionStorage.removeItem(key);
}

export function erase(tool: Tool): Stamp {
  const stamp: Stamp = { version: 2, revision: crypto.randomUUID() };
  localStorage.setItem(keyFor(tool), JSON.stringify(stamp));
  retireOld(tool);
  if (localStorage.getItem(keyFor(tool)) !== JSON.stringify(stamp) || localStorage.getItem(legacyKeys[tool]) !== null ||
      [legacyKeys[tool], keyFor(tool)].some(k => sessionStorage.getItem(k) !== null)) throw new Error("삭제 여부를 확인하지 못했습니다.");
  return stamp;
}

export function inspect(tool: Tool): Stamp | Saved | null {
  const raw = localStorage.getItem(keyFor(tool));
  if (raw === null) {
    const until = Number(localStorage.getItem(noticeKey(tool)));
    if (until > 0 && until <= Date.now()) return erase(tool);
    return null;
  }
  const value = JSON.parse(raw);
  if (value?.version !== 2 || typeof value.revision !== "string") throw new Error("저장 형식을 확인할 수 없습니다.");
  if ("data" in value) {
    if (![1, 7, 30].includes(value.days) || !Number.isSafeInteger(value.savedAt) ||
        !Number.isSafeInteger(value.expiresAt) || value.expiresAt <= value.savedAt ||
        value.expiresAt - value.savedAt > value.days * day) throw new Error("저장기간을 확인할 수 없습니다.");
    if (Date.now() >= value.expiresAt) return erase(tool);
  }
  // A legacy tab may write its retired key again. Never offer it for a second migration.
  retireOld(tool);
  return value;
}

// Start the migration grace period only after the banner has actually been displayed.
export function acknowledgeLegacyNotice(tool: Tool) {
  return underLock(tool, () => {
    if (inspect(tool) || localStorage.getItem(legacyKeys[tool]) === null) return;
    if (!localStorage.getItem(noticeKey(tool))) localStorage.setItem(noticeKey(tool), String(Date.now() + 30 * day));
  });
}

export function persist(tool: Tool, data: unknown, days: Days, savedAt = Date.now(), expiresAt = savedAt + days * day): Saved {
  if (![1, 7, 30].includes(days) || Date.now() >= expiresAt) throw new Error("저장기간이 만료되었습니다.");
  const saved: Saved = { version: 2, revision: crypto.randomUUID(), days, savedAt, expiresAt, data };
  localStorage.setItem(keyFor(tool), JSON.stringify(saved));
  retireOld(tool);
  return saved;
}

export function hasData(value: Stamp | Saved | null): value is Saved {
  return value !== null && "data" in value;
}

export async function eraseAll() {
  const outcomes = await Promise.allSettled(tools.map(tool => underLock(tool, () => {
    erase(tool);
    window.dispatchEvent(new CustomEvent(changeEvent, { detail: tool }));
  })));
  if (outcomes.some(outcome => outcome.status === "rejected")) throw new Error("일부 도구의 삭제를 확인하지 못했습니다. 브라우저 저장 설정을 확인하세요.");
}
