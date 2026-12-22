import { expect, type Page } from '@playwright/test';
export type Applicant = { name: string; idCard: string; phone: string; sessionId?: string; agreed?: boolean };
export class RegistrationPage {
 constructor(readonly page: Page) {}
 async open() { await this.page.goto('/register'); }
 async submit(data: Applicant) {
  await this.page.getByLabel('姓名', {exact:true}).fill(data.name);
  await this.page.getByLabel('身份证号', {exact:true}).fill(data.idCard);
  await this.page.getByLabel('手机号', {exact:true}).fill(data.phone);
  await this.page.getByLabel('报名场次', {exact:true}).selectOption(data.sessionId ?? 'session-a');
  await this.page.getByRole('checkbox', {name:'同意报名须知'}).setChecked(data.agreed ?? true);
  await this.page.getByRole('button', {name:'提交报名',exact:true}).click();
 }
 async expectSuccess() {
  await expect(this.page.getByRole('heading',{name:'报名成功',exact:true})).toBeVisible();
  await expect(this.page.getByTestId('registration-no')).toHaveText(/^REG-[A-F0-9]{8}$/);
 }
 maskedPhone() { return this.page.getByTestId('masked-phone'); }
}
