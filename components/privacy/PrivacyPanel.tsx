"use client";
import { useEffect, useState } from "react";
import { acknowledgeLegacyNotice, changeEvent, eraseAll, inspect, keyFor, legacyKeys, tools, underLock } from "../../lib/privacy/browser-store";
import type { Days, Tool } from "../../lib/privacy/browser-store";

type Controls = {
  tool: Tool;
  view: { ready: boolean; legacy: boolean; days: Days | 0; expires: number; message: string };
  enable: (days: Days, migrate?: boolean) => Promise<void>;
  remove: (reset: boolean) => Promise<void>;
  loadLegacy: () => Promise<void>;
};
export function ExpiryCheck() {
  useEffect(() => {
    const check = () => {
      if (document.visibilityState !== "hidden") for (const tool of tools) {
        void underLock(tool, () => inspect(tool)).catch(() => { /* Tool shows recovery options on open. */ });
      }
    };
    const changed = (event: StorageEvent) => {
      if (!event.key || tools.some(t => event.key === keyFor(t))) check();
    };
    check();
    window.addEventListener("storage", changed);
    window.addEventListener("pageshow", check); window.addEventListener("focus", check);
    document.addEventListener("visibilitychange", check);
    return () => { window.removeEventListener("storage", changed); window.removeEventListener("pageshow", check); window.removeEventListener("focus", check); document.removeEventListener("visibilitychange", check); };
  }, []);
  return null;
}
function LegacyAtHome() {
  const [pending, setPending] = useState<Tool[]>([]);
  useEffect(() => {
    let alive = true;
    const refresh = () => void Promise.all(tools.map(tool => underLock(tool, () => !inspect(tool) && localStorage.getItem(legacyKeys[tool]) !== null).catch(() => false))).then(found => {
      if (alive) setPending(tools.filter((_, index) => found[index]));
    });
    refresh();
    window.addEventListener(changeEvent, refresh); window.addEventListener("storage", refresh);
    return () => { alive = false; window.removeEventListener(changeEvent, refresh); window.removeEventListener("storage", refresh); };
  }, []);
  useEffect(() => { for (const tool of pending) void acknowledgeLegacyNotice(tool).catch(() => {}); }, [pending]);
  const names = { risk: "위험도 분석", safeguards: "안전성 확보조치", "ai-hacking": "AI 해킹 예방 점검" };
  if (!pending.length) return null;
  return <p role="status">이전 저장본이 있습니다. 최초 안내 후 30일 이내에 해당 도구에서 불러오기·기간 저장·삭제를 선택하세요. 이후 접속 시 만료본을 삭제합니다. {pending.map(tool => <a key={tool} href={"/" + tool}>{names[tool]} </a>)}</p>;
}
export function PrivacyPanel({ controls }: { controls?: Controls }) {
  const [days, setDays] = useState<Days>(7);
  const [message, setMessage] = useState("");
  const [english, setEnglish] = useState(false);
  async function clearAll() {
    if (!window.confirm("세 도구의 현재·이전 브라우저 저장본을 모두 삭제할까요? 열린 도구에 삭제가 반영됩니다. 화면 설정과 내려받은 파일은 별도로 관리합니다.")) return;
    try { await eraseAll(); setMessage("세 도구의 브라우저 저장본 삭제를 확인했습니다."); }
    catch { setMessage("일부 저장본 삭제를 확인하지 못했습니다. 브라우저의 사이트 데이터 설정을 확인하세요."); }
  }
  const legacy = controls?.view.legacy, tool = controls?.tool;
  useEffect(() => { if (legacy && tool) void acknowledgeLegacyNotice(tool).catch(() => {}); }, [legacy, tool]);
  return <section className="privacy-panel no-print" aria-label="점검정보 관리">
    {!controls && <LegacyAtHome/>}
    {legacy && <p role="status"><strong>이전 저장본이 있습니다.</strong> 아래 ‘저장 설정 및 보호 안내’를 열어 불러오기, 기간을 정해 저장 또는 삭제를 선택하세요. 최초 안내일부터 30일 동안 원본을 보존하고, 기한이 지난 뒤 접속 시 삭제합니다.</p>}
    <details><summary>저장 설정 및 개인정보·보안정보 보호 안내</summary>
      <p>점검 응답은 이 브라우저에서 계산하며 서버로 전송하지 않습니다. 새 점검은 기본적으로 화면 메모리에서 진행합니다. 저장을 선택하지 않고 새로고침하거나 페이지를 닫으면 입력이 사라집니다.</p>
      {controls && <fieldset disabled={!controls.view.ready}><legend>이 브라우저에 점검정보 저장</legend>
        <p>기본정보, 적용조건, 답변, 사유·증적 메모, 진행 위치 및 이전 기준 원본(해당 시)을 저장합니다. 같은 브라우저 프로필을 쓰는 사람도 볼 수 있습니다.</p>
        <label>보존기간 <select aria-label="보존기간" value={days} onChange={e => setDays(Number(e.target.value) as Days)}>{[1,7,30].map(n => <option key={n} value={n}>{n}일{n === 7 ? " (권장)" : ""}</option>)}</select></label>
        {legacy ? <div className="privacy-actions">
          <button onClick={() => { if (window.confirm("현재 입력을 이전 저장본으로 교체하고 저장본을 삭제할까요? 현재 화면에서만 사용합니다.")) void controls.loadLegacy(); }}>이전 점검을 화면에만 불러오기</button>
          <button onClick={() => { if (window.confirm("이전 점검을 검증한 뒤 현재 입력을 교체하고 선택한 기간 동안 저장할까요?")) void controls.enable(days, true); }}>이전 점검을 선택 기간으로 이전</button></div> :
          <button onClick={() => void controls.enable(days)}>{controls.view.days ? "선택 기간으로 다시 저장" : "이 브라우저에 저장 시작"}</button>}
        {controls.view.days > 0 && <p>현재 {controls.view.days}일 저장 · 만료 {new Date(controls.view.expires).toLocaleString("ko-KR")}</p>}
        <p>보존기간은 저장 시작 시점부터 계산합니다. 브라우저가 닫혀 있는 동안에는 삭제할 수 없어 다음 접속·탭 활성화 때 만료본을 확인해 삭제합니다.</p>
        <button onClick={() => { if (window.confirm("현재 도구의 이전·현재 저장본을 지우고 저장을 해제할까요? 이 탭의 현재 입력은 유지됩니다.")) void controls.remove(false); }}>현재 도구 저장정보 삭제·저장 해제</button>
      </fieldset>}
      <p>공용 PC에서는 저장 기능을 끄고 가상의 명칭을 사용하세요. 실제 개인정보, 비밀번호, 인증키, 내부 주소와 비공개 증적자료를 입력하지 마세요. 도구의 ‘점검 초기화’는 해당 화면 입력과 저장본을 함께 지웁니다.</p>
      <button type="button" onClick={clearAll}>모든 도구의 저장정보 삭제</button>
      <p>공유용 파일에는 문항별 결과와 요약이 포함됩니다. 백업에는 입력 원문이 포함됩니다. 다운로드한 JSON·PDF, 종이 출력물과 메일은 이용자가 별도로 관리·폐기해야 합니다.</p>
      <p>법령·안내서·보도자료·의결서 링크는 외부 서비스로 이동합니다. 공식자료 검색을 직접 열면 해당 검색어가 전달됩니다. 사이트를 열면 Vercel이 페이지·이미지 요청을 처리합니다. 점검 응답은 요청에 포함하지 않습니다. 이 프로젝트의 Web Analytics는 꺼져 있고, 외부 로그 전송 경로도 설정되어 있지 않습니다. 운영자가 Vercel에서 오류 확인을 위해 조회할 수 있는 런타임 로그는 최근 1시간입니다. 호스팅 사업자 내부의 전체 접속기록 항목과 보존기간은 확인 중입니다.</p>
      <p>오류제보는 화면의 <a href="mailto:lyh87@korea.kr">이메일 문의</a>를 이용하세요. 수신자는 오류 확인과 회신을 위해 발신 주소, 제목, 본문과 직접 첨부한 파일을 받습니다. 제보 메일의 보관 및 삭제는 같은 주소로 문의할 수 있습니다. 점검 백업·원본 증적 대신 가상의 예시를 보내주세요.</p>
      <p>개인이 제작한 비공식 참고 도구입니다. 결과는 개별 사안의 법적 적합성 또는 개인정보보호위원회의 공식 판단을 대체할 수 없습니다.</p>
      <button type="button" lang="en" aria-expanded={english} onClick={() => setEnglish(!english)}>English privacy notice</button>
      {english && <p lang="en">Assessments run in your browser. Saving is off by default. An explicit choice keeps a local copy for 1, 7 or 30 days. Expired copies are removed when the site can run again. Use aliases, avoid shared devices and manage downloaded files separately. Official references open external services. Vercel processes page requests. Web Analytics is off and no external log drain is configured. The operator can view the last hour of runtime logs. Email feedback sends your address, subject, message and any attachments to the recipient for troubleshooting and replies.</p>}
    </details>
    <p role="status" aria-live="polite">{message || controls?.view.message}</p>
  </section>;
}
