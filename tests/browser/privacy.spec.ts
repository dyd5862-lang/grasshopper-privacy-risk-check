import { test, expect, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

const cases = [
  { path: "risk", key: "privacy-risk-self-check" },
  { path: "safeguards", key: "grasshopper-safeguards-check" },
  { path: "ai-hacking", key: "grasshopper-ai-hacking-check" },
];
const marker = "Fixture-Orchid-451";
const key = (page: Page, k: string) => page.evaluate(k => localStorage.getItem(k), k);
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
async function manage(page: Page) {
  const panel = page.getByRole("region", { name: "점검정보 관리" });
  const details = panel.locator("details");
  if (await details.getAttribute("open") === null) await panel.locator("summary").click();
  return panel;
}
async function visit(page: Page, path: string) {
  page.on("dialog", d => d.accept());
  await page.goto("/" + path); await expect(button(page,"저장 파일 복원")).toBeVisible();
}
async function fillState(page: Page, path: string) {
  if (path === "risk") {
    await button(page,"대상 확인").click(); await page.getByPlaceholder("예: ○○기관").fill(marker);
    await button(page,"26개 보호조치 점검").click(); await page.getByRole("button", {name:/현재 조치를 이행하고 있음/}).first().click();
  } else if (path === "safeguards") {
    await page.getByLabel("기관 또는 사업자명").fill(marker);
    await button(page,"조문별 점검으로 이동").click();
    await page.locator('input[type="radio"][value="PASS"]').first().check();
    await page.getByLabel("판단 사유·마스킹된 설명").first().fill(marker);
  } else {
    await button(page,"기본정보 입력하기").click();
    await page.getByRole("combobox", {name:"기관·기업 유형"}).selectOption("민간기업");
    await page.getByRole("navigation",{name:"AI 해킹 예방 점검 단계"}).getByRole("button",{name:/영역별 점검/}).click();
    await page.locator('input[type="radio"][value="na"]').first().check();
    await page.getByPlaceholder(/점검 범위에/).first().fill(marker);
  }
}
for (const item of cases) {
  test(item.path + " · private by default, explicit storage, cross-tab reset and stale edits", async ({page,context,baseURL}) => {
    const v2 = item.key+"-v2", v1 = item.key+"-v1";
    const siteOrigin = new URL(baseURL!).origin;
    let sentMarker = false, externalRequest = false;
    context.on("request", request => {
      const url = new URL(request.url());
      sentMarker ||= decodeURI(request.url()).includes(marker) || (request.postData() ?? "").includes(marker);
      externalRequest ||= ["http:", "https:"].includes(url.protocol) && url.origin !== siteOrigin;
    });
    await visit(page,item.path); await fillState(page,item.path);
    expect(await key(page,v1)).toBeNull(); expect(await key(page,v2)).toBeNull();
    await manage(page); await button(page,"이 브라우저에 저장 시작").click();
    await expect.poll(() => key(page,v2)).toContain(marker);
    const saved = JSON.parse((await key(page,v2))!);
    expect(saved.expiresAt-saved.savedAt).toBe(7*86400000);
    expect(Object.keys(saved.data.answers ?? saved.data.responses).length).toBeGreaterThan(0);
    const b = await context.newPage(); await visit(b,item.path);
    await expect(b.getByText("동의한 기간 내 저장본을 복원했습니다.")).toBeVisible();
    await button(page,"점검 초기화").click();
    await expect.poll(() => key(page,v2)).not.toContain(marker);
    await expect(b.getByText("삭제 또는 만료되어 저장을 해제했습니다.")).toBeVisible();
    await fillState(b,item.path);
    expect(Object.keys(JSON.parse((await key(b,v2))!)).sort()).toEqual(["revision","version"]);
    await b.reload(); await page.reload();
    const c = await context.newPage(); await visit(c,item.path);
    expect(await key(c,v1)).toBeNull(); expect(await key(c,v2)).not.toContain(marker);
    expect(sentMarker).toBe(false);
    expect(externalRequest).toBe(false);
  });
  test(item.path + " · legacy choice, consent expiry, sharing, print and local restore", async ({page},info) => {
    await visit(page,item.path); await fillState(page,item.path); await manage(page);
    await page.getByLabel("보존기간").selectOption("1"); await button(page,"이 브라우저에 저장 시작").click();
    const v2=item.key+"-v2",v1=item.key+"-v1";
    await expect.poll(()=>key(page,v2)).toContain(marker);
    const state=JSON.parse((await key(page,v2))!).data;
    await page.evaluate(({v1,v2,state})=>{localStorage.removeItem(v2);localStorage.setItem(v1,JSON.stringify(state));},{v1,v2,state});
    await page.reload();
    await expect(page.getByText("이전 저장본이 있습니다.")).toBeVisible();
    expect(await key(page,v1)).toContain(marker); expect(await key(page,v2)).toBeNull();
    await manage(page); await page.getByLabel("보존기간").selectOption("30"); await button(page,"이전 점검을 선택 기간으로 이전").click();
    await expect.poll(()=>key(page,v2)).toContain(marker); expect(await key(page,v1)).toBeNull();
    expect(JSON.parse((await key(page,v2))!).days).toBe(30);
    async function download(full:boolean) {
      await button(page,"결과 데이터 저장").click();
      if (full) await page.getByRole("radio",{name:/백업용/}).check();
      const [d] = await Promise.all([page.waitForEvent("download"),button(page,"JSON 다운로드").click()]);
      const path=info.outputPath(full?"backup.json":"share.json"); await d.saveAs(path);return {path,text:await readFile(path,"utf8")};
    }
    const shared=await download(false), backup=await download(true);
    expect(shared.text).not.toContain(marker); expect(shared.text).not.toMatch(/"previousAssessment"|"profile"|"evidence"|"reason"/);
    expect(JSON.parse(shared.text).results.length).toBe(item.path==="risk"?26:item.path==="safeguards"?146:34);
    expect(backup.text).toContain(marker);
    await page.emulateMedia({media:"print"});
    await expect(page.locator("#private-print-report")).toBeVisible();
    const pdf=info.outputPath("share.pdf");await page.pdf({path:pdf});
    const printed=execFileSync("pdftotext",[pdf,"-"],{encoding:"utf8"});expect(printed).not.toContain(marker);expect(printed.trim().length).toBeGreaterThan(80);
    await page.emulateMedia({media:"screen"});
    await button(page,"현재 도구 저장정보 삭제·저장 해제").click();
    await expect.poll(()=>key(page,v2)).not.toContain(marker);
    const stillHere=await download(true);expect(stillHere.text).toContain(marker);
    await button(page,"점검 초기화").click();
    await page.getByLabel("복원할 점검 파일").setInputFiles(backup.path);
    await expect(page.getByText("점검 파일을 불러왔습니다.")).toBeVisible(); expect(await key(page,v2)).not.toContain(marker);
    await button(page,"이 브라우저에 저장 시작").click(); await expect.poll(()=>key(page,v2)).toContain(marker);
    await page.evaluate(v2=>{const s=JSON.parse(localStorage.getItem(v2)!);s.savedAt=Date.now()-31*86400000;s.expiresAt=s.savedAt+s.days*86400000;localStorage.setItem(v2,JSON.stringify(s));window.dispatchEvent(new Event("focus"));},v2);
    await expect.poll(()=>key(page,v2)).not.toContain(marker);
    await page.reload();expect(await key(page,v2)).not.toContain(marker);
  });
}
test("four routes enforce CSP without browser violations and render on mobile",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  const violations:string[]=[]; const errors:string[]=[];
  page.on("console",m=>{if (/content security policy|violates the following/i.test(m.text()))violations.push(m.text());});
  page.on("pageerror",e=>errors.push(e.message));
  for(const path of ["","risk","safeguards","ai-hacking"]) {
    const r=await page.goto("/"+path);expect(r?.status()).toBe(200);
    const h=r!.headers(), policy=h["content-security-policy"];
    expect(policy).toContain("'sha256-");expect(policy).toContain("frame-ancestors 'none'");expect(policy).not.toContain("unsafe-eval");
    expect(h["x-frame-options"]).toBe("DENY");expect(h["referrer-policy"]).toBe("no-referrer");
    expect(h["x-content-type-options"]).toBe("nosniff");expect(h["permissions-policy"]).toContain("camera=()");expect(h["strict-transport-security"]).toContain("includeSubDomains");
    await manage(page);await button(page,"English privacy notice").click();await expect(page.locator('p[lang="en"]')).toBeVisible();
    expect(await page.locator("img").evaluateAll(images=>images.every(i=>i instanceof HTMLImageElement && (!i.complete || i.naturalWidth>0)))).toBe(true);
    const dims=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);expect(dims[0]).toBeLessThanOrEqual(dims[1]+1);
  }
  expect(violations).toEqual([]);expect(errors).toEqual([]);
});
test("home erases only assessment keys, confirms cancellation and preserves reader settings",async({page})=>{
  await page.goto("/");await manage(page);
  const allKeys = [...cases.map(c=>c.key), "grasshopper-emergency-check"];
  await page.evaluate(keys=>{for(const k of keys){localStorage.setItem(k+"-v1","fixture");sessionStorage.setItem(k+"-v1","fixture");}localStorage.setItem("unrelated-preference","keep");},allKeys);
  page.once("dialog",d=>d.dismiss());await button(page,"모든 도구의 저장정보 삭제").click();expect(await key(page,cases[0].key+"-v1")).toBe("fixture");
  page.once("dialog",d=>d.accept());await button(page,"모든 도구의 저장정보 삭제").click();
  await expect(page.getByText("모든 도구의 브라우저 저장본 삭제를 확인했습니다.")).toBeVisible();
  for (const k of allKeys){expect(await key(page,k+"-v1")).toBeNull();expect(Object.keys(JSON.parse((await key(page,k+"-v2"))!)).sort()).toEqual(["revision","version"]);expect(await page.evaluate(k=>sessionStorage.getItem(k),k+"-v1")).toBeNull();}
  expect(await key(page,"unrelated-preference")).toBe("keep");
});

for (const item of cases) {
  test(item.path + " · queued stale edit cannot re-enable persistence after opt-out", async ({page,context}) => {
    const v2=item.key+"-v2";
    await visit(page,item.path);await fillState(page,item.path); await manage(page);
    await button(page,"이 브라우저에 저장 시작").click();await expect.poll(()=>key(page,v2)).toContain(marker);
    const b=await context.newPage();await visit(b,item.path);
    await expect(b.getByText("동의한 기간 내 저장본을 복원했습니다.")).toBeVisible();
    if(item.path==="risk") {await button(b,"대상 확인").click(); await expect.poll(async()=>JSON.parse((await key(b,v2))!).data.screen).toBe("profile");}
    const holder=await context.newPage();await holder.goto("/");
    await holder.evaluate(k=>{
      const w=window as Window & {releaseFixtureLock?:()=>void};
      void navigator.locks.request(k,()=>new Promise<void>(resolve=>{w.releaseFixtureLock=resolve;}));
    },v2);
    await holder.waitForFunction(()=>Boolean((window as Window & {releaseFixtureLock?:()=>void}).releaseFixtureLock));
    await button(page,"현재 도구 저장정보 삭제·저장 해제").click();
    if(item.path==="risk") await b.getByPlaceholder("예: 민원관리시스템").fill("Fixture-pending");
    else if(item.path==="safeguards") await b.getByLabel("개인정보처리시스템명").fill("Fixture-pending");
    else await b.getByPlaceholder(/점검 범위에/).first().fill("Fixture-pending");
    await holder.evaluate(()=>{(window as Window & {releaseFixtureLock?:()=>void}).releaseFixtureLock?.();});
    await expect.poll(()=>key(page,v2)).not.toContain(marker);
    await expect.poll(async()=>Object.keys(JSON.parse((await key(b,v2))!)).sort()).toEqual(["revision","version"]);
    await b.reload();expect(await key(b,v2)).not.toContain("Fixture-pending");
  });
}
test("restricted browser storage keeps all tools usable in memory",async({context})=>{
  await context.addInitScript(()=>Object.defineProperty(window,"localStorage",{get(){throw new DOMException("disabled","SecurityError");}}));
  for(const item of cases) {
    const page=await context.newPage();await visit(page,item.path);await fillState(page,item.path);
    await button(page,"결과 데이터 저장").click();await expect(page.getByRole("dialog")).toBeVisible();await button(page,"취소").click();
    await page.close();
  }
});
test("same-origin framing is denied by the tested site's response",async({page})=>{
  await page.route("**/fixture-host",route=>route.fulfill({contentType:"text/html",body:'<title>Fixture</title><iframe src="/risk" title="fixture"></iframe>'}));
  const blocked=page.waitForEvent("console",{predicate:m=>/frame-ancestors|X-Frame-Options/i.test(m.text())});
  await page.goto("/fixture-host");await blocked;expect(await page.frameLocator("iframe").getByRole("button",{name:"대상 확인"}).count()).toBe(0);
});
test("home announces a legacy copy before its 30-day migration window; revisiting purges expired legacy", async({page})=>{
  await page.goto("/");const legacy=cases[0].key+"-v1", current=cases[0].key+"-v2",notice=current+"-legacy-notice";
  await page.evaluate(k=>localStorage.setItem(k,"legacy-fixture"),legacy);await page.reload();
  await expect(page.getByText(/최초 안내 후 30일 이내/)).toBeVisible();await expect.poll(()=>key(page,notice)).not.toBeNull();
  expect(await key(page,legacy)).toBe("legacy-fixture");
  await page.evaluate(k=>localStorage.setItem(k,String(Date.now()-1)),notice);await page.reload();
  await expect.poll(()=>key(page,legacy)).toBeNull();expect(await key(page,notice)).toBeNull();
});
test("invalid JSON preserves current answers; markup-like text renders as literal text",async({page})=>{
  await visit(page,"safeguards");
  const text="<b>Fixture text</b>";await page.getByLabel("기관 또는 사업자명").fill(text);
  await page.getByLabel("복원할 점검 파일").setInputFiles({name:"fixture.json",mimeType:"application/json",buffer:Buffer.from('{"version":99}')});
  await expect(page.getByText(/파일을 읽지 못했습니다/)).toBeVisible();await expect(page.getByLabel("기관 또는 사업자명")).toHaveValue(text);
  await button(page,"현재 결과 확인").click();await expect(page.locator("main").getByText(text,{exact:false}).first()).toBeVisible();
  expect(await page.getByText("Fixture text",{exact:true}).count()).toBe(0);
});
test("safeguards backup keeps the original assessment while shared JSON omits it and its free text",async({page})=>{
  await visit(page,"safeguards");
  const legacy={schemaVersion:1,sourceVersion:"2025-9호 / 안내서 2025.11 / 대응표 1.0 (2026-09-18)",profile:{organization:"Former-Fixture",systemName:"",fileName:"",date:"2026-11-01"},facts:{},factNotes:{"F-11":"Archive-Fixture"},responses:{},scopes:{}};
  await page.getByLabel("복원할 점검 파일").setInputFiles({name:"legacy.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(legacy))});
  await expect(page.getByText("점검 파일을 불러왔습니다.")).toBeVisible();
  for(const full of [false,true]) {
    await button(page,"결과 데이터 저장").click();if(full)await page.getByRole("radio",{name:/백업용/}).check();
    const [download]=await Promise.all([page.waitForEvent("download"),button(page,"JSON 다운로드").click()]);
    const text=await readFile((await download.path())!,"utf8");
    if(full){expect(JSON.parse(text).state.previousAssessment.profile.organization).toBe("Former-Fixture");expect(text).toContain("Archive-Fixture");}
    else expect(text).not.toMatch(/previousAssessment|Former-Fixture|Archive-Fixture/);
  }
});
