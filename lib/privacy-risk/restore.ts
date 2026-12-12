import { guideVersion } from "../../app/guide-pages";
import { checks } from "./checks";
import { answerLabel, initialProfile, serviceName } from "./constants";
import type { AssessmentState } from "./storage";
import type { Answer, Evidence } from "./types";
import { choice, dateValue, invalid, readJson, record, stringValue } from "../privacy/validation";

export const newRisk = (): AssessmentState => ({
  sourceVersion: guideVersion, originalSourceVersion: guideVersion, profile: { ...initialProfile, identifiers: [] },
  answers: {}, evidence: {}, screen: "intro",
});
const ids = new Set(checks.map(q => String(q.id)));
const versions = [guideVersion, "2025.11"] as const;
const answerKeys = Object.keys(answerLabel) as Answer[];
function questionId(id: string) { if (!ids.has(id)) invalid(); return Number(id); }
function evidenceList(value: unknown): Evidence[] {
  if (!Array.isArray(value) || value.length > 1000) invalid();
  return value.map(item => {
    const e = record(item);
    return { title: stringValue(e.title, 1000), note: stringValue(e.note ?? "", 4000), owner: stringValue(e.owner ?? "", 200), date: dateValue(e.date ?? "") };
  });
}
export function parseRisk(text: string): AssessmentState {
  let p = readJson(text);
  if (p.tool !== undefined) {
    if (p.tool !== "grasshopper-risk" || p.version !== 1 || p.kind !== "backup") invalid();
    p = record(p.state);
  }
  const legacyReport = p.title === serviceName + " 결과" && Array.isArray(p.results);
  if (!legacyReport && (!("answers" in p) || !("evidence" in p) || !("screen" in p))) invalid();
  const s = newRisk();
  s.sourceVersion = choice(p.sourceVersion ?? "2025.11", versions);
  s.originalSourceVersion = choice(p.originalSourceVersion ?? s.sourceVersion, versions);
  s.screen = choice(legacyReport ? "result" : p.screen, ["intro", "profile", "check", "result", "cases"]);
  const profile = record(p.profile);
  for (const key of ["organization", "systemName", "fileName"] as const) s.profile[key] = stringValue(profile[key] ?? "", 200);
  s.profile.purpose = stringValue(profile.purpose ?? "", 4000);
  s.profile.assessmentDate = dateValue(profile.assessmentDate ?? "");
  for (const key of ["dataSubjects", "handlers"] as const) {
    const n = stringValue(profile[key] ?? "", 16);
    if (n && (!/^\d+$/.test(n) || !Number.isSafeInteger(Number(n)))) invalid();
    s.profile[key] = n;
  }
  s.profile.organizationType = choice(profile.organizationType ?? initialProfile.organizationType, ["공공기관","대기업","중견기업","중소기업","소상공인","개인","단체","기타"]);
  s.profile.storage = choice(profile.storage ?? "unknown", ["all","partial","none","unknown"]);
  s.profile.subjectType = choice(profile.subjectType ?? "unknown", ["nonuser","user","unknown"]);
  s.profile.storageLocation = choice(profile.storageLocation ?? "unknown", ["internal","internet","dmz","unknown"]);
  s.profile.dpia = choice(profile.dpia ?? "unknown", ["yes","no","unknown"]);
  const identifiers = profile.identifiers ?? [];
  if (!Array.isArray(identifiers) || identifiers.length > 4) invalid();
  s.profile.identifiers = identifiers.map(x => choice(x, ["주민등록번호","여권번호","운전면허번호","외국인등록번호"]));
  for (const key of ["sensitive","website","externalNetwork","outsourced"] as const) {
    if (key in profile) { const b = profile[key]; if (typeof b !== "boolean") invalid(); s.profile[key] = b; }
  }
  if (legacyReport) {
    const seen = new Set<number>();
    for (const item of p.results as unknown[]) {
      const row = record(item), id = questionId(String(row.number));
      if (seen.has(id)) invalid();
      seen.add(id);
      if (row.answer !== "미답변") {
        const key = answerKeys.find(k => answerLabel[k] === row.answer);
        if (!key) invalid();
        s.answers[id] = key;
      }
      const entries = evidenceList(row.evidence ?? []);
      if (entries.length) s.evidence[id] = entries;
    }
    if (seen.size !== ids.size) invalid();
  } else {
    for (const [k,v] of Object.entries(record(p.answers))) s.answers[questionId(k)] = choice(v, answerKeys);
    for (const [k,v] of Object.entries(record(p.evidence))) s.evidence[questionId(k)] = evidenceList(v);
  }
  return s;
}
