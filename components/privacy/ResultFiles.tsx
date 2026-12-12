"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { fileLimit } from "../../lib/privacy/validation";

export type SharedResult = { title: string; summary: string[]; results: { id: string; question: string; answer: string }[] };
export function ResultFiles({ shared, backup, restore, maxBytes = fileLimit, detailedPrint = true }: {
  shared: SharedResult; backup: () => object; restore: (raw: string) => () => boolean; maxBytes?: number; detailedPrint?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<"json" | "print">("json");
  const [full, setFull] = useState(false);
  const [error, setError] = useState("");
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const node = document.createElement("article"); node.id = "private-print-report"; document.body.append(node);
    const clear = () => { delete document.body.dataset.detailedPrint; };
    queueMicrotask(() => setHost(node)); window.addEventListener("afterprint", clear);
    return () => { clear(); node.remove(); window.removeEventListener("afterprint", clear); };
  }, []);
  function open(kind: "json" | "print") {
    setKind(kind); setFull(false); setError(""); dialog.current?.showModal();
  }
  function output() {
    dialog.current?.close();
    if (kind === "print") {
      if (full) document.body.dataset.detailedPrint = "true";
      else delete document.body.dataset.detailedPrint;
      window.print(); return;
    }
    const data = full ? backup() : { kind: "shared", version: 1, ...shared };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    if (full && blob.size > maxBytes) { setError("백업 크기가 복원 한도를 초과합니다. 증적·메모 분량을 줄인 뒤 다시 저장하세요."); return; }
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = shared.title + (full ? "-백업" : "-공유") + ".json";
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function read(input?: File) {
    if (!input) return;
    try {
      if (input.size > maxBytes) throw Error();
      const apply = restore(await input.text());
      if (window.confirm("현재 점검 입력을 이 파일의 검증된 점검정보로 교체할까요?")) { setError(apply() ? "점검 파일을 불러왔습니다." : "다른 탭의 변경이 반영되었습니다. 현재 입력을 확인한 뒤 다시 시도하세요."); }
    } catch { setError("파일을 읽지 못했습니다. 이 도구의 정상 백업 파일과 크기 제한을 확인하세요. 현재 입력은 유지됩니다."); }
  }
  return <>
    <div className="privacy-actions no-print">
      <button onClick={() => open("json")}>결과 데이터 저장</button>
      <button onClick={() => file.current?.click()}>저장 파일 복원</button>
      <input type="file" accept=".json,application/json" aria-label="복원할 점검 파일" hidden ref={file} onChange={e => { const selected = e.target.files?.[0]; e.target.value = ""; void read(selected); }}/>
      <button onClick={() => open("print")}>결과보고서 인쇄 / PDF</button>
    </div>{error && <p className="no-print" role="status">{error}</p>}
    <dialog className="privacy-dialog no-print" ref={dialog} aria-label="결과에 포함할 항목"><h2>{kind === "json" ? "파일에 포함할 항목" : "인쇄·PDF에 포함할 항목"}</h2>
      <label><input type="radio" name="output-scope" checked={!full} onChange={() => setFull(false)}/> 공유용 · 요약 및 문항별 결과</label>
      {(kind === "json" || detailedPrint) && <label><input type="radio" name="output-scope" checked={full} onChange={() => setFull(true)}/> {kind === "json" ? "백업용 · 전체 점검 복원 가능" : "상세 인쇄 · 현재 결과보고서"}</label>}
      <p>{full ? (kind === "json" ? "기본정보, 기관·시스템·파일명, 응답, 증적·담당부서·사유 및 이전 기준 원본이 있으면 포함됩니다." : "현재 보고서에 표시되는 기관 식별정보, 응답·사유와 증적 정보가 포함될 수 있습니다.") :
        "포함: 도구명, 요약, 문항 번호·명칭·판정. 제외: 기관·부서·시스템·파일명, 메모, 증적, 세부 사유, 이전 점검 원본. 공유용 파일로는 복원할 수 없습니다."}</p>
      <p>결과 파일과 출력물은 사이트의 삭제 기능으로 지울 수 없습니다.</p>
      <div className="privacy-actions"><button onClick={() => dialog.current?.close()}>취소</button><button onClick={output}>{kind === "json" ? "JSON 다운로드" : "인쇄 창 열기"}</button></div>
    </dialog>
    {host && createPortal(<><h1>{shared.title}</h1><p>공유용 점검 결과</p>{shared.summary.map((s,i) => <p key={i}>{s}</p>)}
      <table><thead><tr><th>번호</th><th>문항</th><th>판정</th></tr></thead><tbody>{shared.results.map(r => <tr key={r.id}><td>{r.id}</td><td>{r.question}</td><td>{r.answer}</td></tr>)}</tbody></table></>, host)}
  </>;
}
