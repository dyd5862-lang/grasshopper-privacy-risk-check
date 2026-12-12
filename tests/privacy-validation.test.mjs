import assert from "node:assert/strict";
import test from "node:test";
import { loadTypeScript } from "./helpers/load-typescript.mjs";
const load = path => loadTypeScript(path, import.meta.url);
const { parseRisk, newRisk } = await load("../lib/privacy-risk/restore.ts");
const { parseState, initialState } = await load("../lib/safeguards/storage.ts");
const { parseAssessment, initialState: ai } = await load("../lib/ai-hacking/storage.ts");
const { createResultData } = await load("../lib/privacy-risk/report.ts");
const { checks } = await load("../lib/privacy-risk/checks.ts");
const { legacySourceVersion } = await load("../data/safeguards/index.ts");
const json = JSON.stringify;

test("old risk report restores localized answers and evidence without merging arbitrary fields", () => {
  const s = newRisk(); s.answers[1] = "yes"; s.evidence[1] = [{title:"Fixture",note:"",owner:"",date:""}];
  const original = createResultData(s.profile,s.answers,s.evidence,checks);
  assert.deepEqual(parseRisk(json(original)).answers,s.answers);
  assert.deepEqual(parseRisk(json(original)).evidence,s.evidence);
  assert.throws(() => parseRisk(json({...original,results:[original.results[0],original.results[0]]})));
});
test("risk rejects foreign tool, unknown ID, calendar date, enum and oversized text", () => {
  const s = newRisk();
  for (const patch of [{tool:"other"},{answers:{99:"yes"}},{answers:{1:"bad"}},{profile:{assessmentDate:"2026-02-31"}},{profile:{organization:"x".repeat(201)}}])
    assert.throws(() => parseRisk(json({...s,...patch})));
});
test("safeguard snapshots validate known facts, item IDs, answers and previous originals", () => {
  const s = initialState("2026-12-11");
  for (const patch of [{facts:{unknown:"YES"}},{facts:{system:"any"}},{responses:{"XX-00":{answer:"PASS"}}},{scopes:{"B-01":{value:"bad"}}},{previousAssessment:{},migratedFrom:legacySourceVersion}])
    assert.throws(() => parseState(json({...s,...patch})));
  const old = {...s,sourceVersion:legacySourceVersion};
  assert.deepEqual(parseState(json({tool:"grasshopper-safeguards-check",state:old})).previousAssessment,old);
});
test("all restorers reject unsafe keys and do not accept a shared output as a backup", () => {
  for (const [read,s] of [[parseRisk,newRisk()],[parseState,initialState()],[parseAssessment,ai()]]) {
    assert.throws(() => read(json({...s,constructor:"invalid"})));
    assert.throws(() => read(json({kind:"shared",version:1,results:[]})));
  }
});
