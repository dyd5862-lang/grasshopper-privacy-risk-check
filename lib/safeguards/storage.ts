import { choice, dateValue, invalid, readJson, record, stringValue } from "../privacy/validation";
import { fields, triOptions } from "../../data/safeguards/fields";
import { questions, legacySourceVersion } from "../../data/safeguards/index";
import type { Answer } from "./types";
import type { State } from './types';
import { sourceVersion } from '../../data/safeguards/index';
export const storageKey='grasshopper-safeguards-check-v1';
export function today(now=new Date()) { return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; }
export function initialState(date=today()): State {
 return {schemaVersion:1,sourceVersion,profile:{organization:'',systemName:'',fileName:'',date},facts:{},factNotes:{},responses:{},scopes:{}};
}
export function clearState(store:Pick<Storage,'removeItem'>){store.removeItem(storageKey);}

const questionIds = new Set(questions.map(q => q.id));
const factFields = new Map(Object.values(fields).flat().map(f => [f.key, f]));
const answers: Answer[] = ["PASS","FAIL","NEEDS_REVIEW","NOT_APPLICABLE","UNANSWERED"];

function cleanSnapshot(p: Record<string, unknown>): State {
  if (p.schemaVersion !== 1) invalid();
  const source = choice(p.sourceVersion, [sourceVersion, legacySourceVersion]);
  const profile = record(p.profile);
  const s = initialState(dateValue(profile.date));
  s.sourceVersion = source;
  for (const k of ["organization","systemName","fileName"] as const) s.profile[k] = stringValue(profile[k] ?? "");
  for (const [key, value] of Object.entries(record(p.facts ?? {}))) {
    const field = factFields.get(key);
    if (!field) invalid();
    if (field.number) {
      const n = stringValue(value, 16);
      if (n && (!/^\d+$/.test(n) || !Number.isSafeInteger(Number(n)))) invalid();
      s.facts[key] = n;
    } else s.facts[key] = choice(value, (field.options ?? triOptions).map(([code]) => code));
  }
  for (const [id, note] of Object.entries(record(p.factNotes ?? {}))) {
    if (!Object.hasOwn(fields, id)) invalid();
    s.factNotes[id] = stringValue(note, 2000);
  }
  for (const [id, item] of Object.entries(record(p.responses ?? {}))) {
    if (!questionIds.has(id)) invalid();
    const r = record(item);
    s.responses[id] = { answer: choice(r.answer, answers), reason: stringValue(r.reason ?? "", 4000),
      evidenceRef: stringValue(r.evidenceRef ?? "", 2000), checkedAt: dateValue(r.checkedAt ?? ""), context: stringValue(r.context ?? "", 16000) };
  }
  for (const [id, item] of Object.entries(record(p.scopes ?? {}))) {
    if (!questionIds.has(id)) invalid();
    const r = record(item);
    s.scopes[id] = { value: choice(r.value, ["YES","NO","UNKNOWN"]), reason: stringValue(r.reason ?? "", 4000),
      evidenceRef: stringValue(r.evidenceRef ?? "", 2000), context: stringValue(r.context ?? "", 16000) };
  }
  return s;
}

export function parseState(raw: string): State {
  let p = readJson(raw);
  if ("tool" in p) {
    if (p.tool !== "grasshopper-safeguards-check" || (p.kind !== undefined && (p.kind !== "backup" || p.version !== 1))) invalid();
    p = record(p.state);
  }
  const clean = cleanSnapshot(p);
  if (clean.sourceVersion === legacySourceVersion)
    return { ...clean, sourceVersion, migratedFrom: legacySourceVersion, previousAssessment: { ...clean } };
  if (p.previousAssessment !== undefined || p.migratedFrom !== undefined) {
    const old = cleanSnapshot(record(p.previousAssessment));
    if (p.migratedFrom !== legacySourceVersion || old.sourceVersion !== legacySourceVersion) invalid();
    clean.migratedFrom = legacySourceVersion;
    clean.previousAssessment = { ...old };
  }
  return clean;
}
