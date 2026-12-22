import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';
import { applicant, reset, state } from '../helpers';
import cases from '../data/validation.json';
test.beforeEach(async ({request}) => reset(request));
test('TC_UI_01 REQ-03 正常报名 @P0', async ({page,request}) => {
 const form = new RegistrationPage(page); await form.open(); await form.submit(applicant); await form.expectSuccess();
 expect(await state(request)).toEqual({capacity:2,registeredCount:1,remaining:1,records:1});
});
for (const row of cases) test(`${row.id} ${row.req} ${row.name} @P1`, async ({page,request}) => {
 const form = new RegistrationPage(page); await form.open(); await form.submit({...applicant,[row.field]:row.value});
 if (row.error) { await expect(page.getByText(row.error,{exact:true})).toBeVisible(); expect((await state(request)).records).toBe(0); }
 else { await form.expectSuccess(); expect((await state(request)).records).toBe(1); }
});
test('TC_UI_07 REQ-04 重复报名 @P0', async ({page,request}) => {
 const form = new RegistrationPage(page); await form.open(); await form.submit(applicant); await form.expectSuccess();
 await form.open(); await form.submit(applicant);
 await expect(page.getByTestId('form-error')).toHaveText('该身份证号已完成报名');
 expect(await state(request)).toEqual({capacity:2,registeredCount:1,remaining:1,records:1});
});
test('TC_UI_08 REQ-05 最后一个名额与满额拒绝 @P0', async ({page,request}) => {
 await reset(request,1); const form=new RegistrationPage(page); await form.open(); await form.submit(applicant); await form.expectSuccess();
 await form.open(); await form.submit({...applicant,idCard:'999999200001010029'});
 await expect(page.getByTestId('form-error')).toHaveText('该场次名额已满');
 expect(await state(request)).toEqual({capacity:1,registeredCount:1,remaining:0,records:1});
});
test('TC_UI_09 REQ-06 不同意须知不得报名 @P1',async ({page,request})=>{
 const form=new RegistrationPage(page);await form.open();await form.submit({...applicant,agreed:false});
 await expect(page.getByText('请先同意报名须知',{exact:true})).toBeVisible();expect((await state(request)).records).toBe(0);
});
test('TC_UI_10 REQ-07 未登录访问管理页转到登录 @P0',async ({page})=>{
 await page.goto('/admin/registrations');await expect(page).toHaveURL(/\/login$/);
 await expect(page.getByRole('heading',{name:'登录'})).toBeVisible();
});
test('TC_STU_01 REQ-09 成功页手机号脱敏显示 @P0', async ({page,request}) => {
 const form = new RegistrationPage(page); await form.open(); await form.submit(applicant); await form.expectSuccess();
 await expect(form.maskedPhone()).toHaveText('138****0001');
 await expect(page.getByText('13800000001',{exact:true})).toHaveCount(0);
 expect((await state(request)).records).toBe(1);
});
test('TC_STU_02 REQ-09 成功页HTML源码不含完整手机号 @P0', async ({page}) => {
 const form = new RegistrationPage(page); await form.open(); await form.submit(applicant); await form.expectSuccess();
 const html = await page.content();
 expect(html).toContain('138****0001');
 expect(html).not.toContain('13800000001');
});
test('TC_STU_04 REQ-09 数据库保留原值且管理员页显示完整手机号 @P1', async ({page,request}) => {
 const form = new RegistrationPage(page); await form.open(); await form.submit(applicant); await form.expectSuccess();
 await page.goto('/login');
 await page.getByLabel('用户名',{exact:true}).fill('admin');
 await page.getByLabel('密码',{exact:true}).fill('admin123');
 await page.getByRole('button',{name:'登录',exact:true}).click();
 await page.goto('/admin/registrations');
 await expect(page.getByTestId('registration-table')).toContainText('13800000001');
 expect((await state(request)).records).toBe(1);
});
