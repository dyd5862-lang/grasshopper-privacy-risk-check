import { test, expect } from '@playwright/test';

test('긴급점검 저장 동의, 복원 및 초기화', async ({page}) => {
  await page.goto('/emergency');
  const panel = page.getByRole('region', {name:'점검정보 관리'});
  await expect(panel).toContainText('현재 화면에서만 진행 중');
  const agency = page.getByLabel('기관명 또는 별칭');
  await agency.fill('예시 기관');
  await page.reload();
  await expect(agency).toHaveValue('');
  await agency.fill('예시 기관');
  await panel.locator('summary').click();
  await panel.getByLabel('보존기간').selectOption('1');
  await panel.getByText('이 브라우저에 저장 시작').click();
  await expect(panel).toContainText('현재 1일 저장');
  await page.reload();
  await expect(agency).toHaveValue('예시 기관');
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button',{name:'점검 초기화',exact:true}).click();
  await expect(panel).toContainText('저장본 삭제를 확인했습니다');
  await page.reload();
  await expect(agency).toHaveValue('');
});

test('긴급점검 하단 작업과 기존 파일 복원', async ({page}) => {
  await page.goto('/emergency');
  const save=page.getByRole('button',{name:'결과 데이터 저장'});
  await expect(save).toBeVisible();
  await expect(page.getByText('점검 파일 저장',{exact:true})).toHaveCount(0);
  await expect(page.locator('input[type=file]')).toBeHidden();
  await expect(page.getByRole('button',{name:'결과보고서 인쇄 / PDF'})).toBeVisible();
  await save.click();
  await page.getByText('백업용 · 전체 점검 복원 가능').click();
  const download=page.waitForEvent('download');
  await page.getByText('JSON 다운로드').click();
  const chunks:Buffer[]=[];
  for await(const chunk of await (await download).createReadStream()) chunks.push(chunk);
  const {emergencyV1}=JSON.parse(Buffer.concat(chunks).toString());
  emergencyV1[0]='기존 기관';
  page.once('dialog', d=>d.accept());
  await page.getByLabel('복원할 점검 파일').setInputFiles({
    name:'public-emergency.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({emergencyV1}))
  });
  await expect(page.getByLabel('기관명 또는 별칭')).toHaveValue('기존 기관');
  await page.getByRole('button',{name:'현재 결과 확인'}).click();
  await expect(page.getByRole('heading',{name:'긴급점검 결과보고서'})).toBeVisible();
});
