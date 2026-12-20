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
  await page.getByRole('button',{name:'초기화',exact:true}).click();
  await expect(panel).toContainText('저장본 삭제를 확인했습니다');
  await page.reload();
  await expect(agency).toHaveValue('');
});
