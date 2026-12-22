import { test, expect } from '@playwright/test';
import { reset, state, postForm } from '../helpers';
test.beforeEach(async({request})=>reset(request));
test('TC_API_01 REQ-03 HTTP表单报名成功 @P0',async({request})=>{
 const r=await postForm(request);expect(r.status()).toBe(302);expect(r.headers().location).toMatch(/\/registration\/success\/REG-/);
 expect((await state(request)).records).toBe(1);
});
test('TC_API_02 REQ-01 服务端拒绝1字姓名 @P1',async({request})=>{
 const r=await postForm(request,{name:'甲'});expect(r.status()).toBe(200);expect(await r.text()).toContain('姓名长度应为2到20个字符');expect((await state(request)).records).toBe(0);
});
test('TC_API_03 REQ-02 服务端拒绝12开头手机号 @P1',async({request})=>{
 const r=await postForm(request,{phone:'12000000000'});expect(r.status()).toBe(200);expect(await r.text()).toContain('手机号格式不正确');expect((await state(request)).records).toBe(0);
});
test('TC_STU_03 REQ-09 HTTP成功页响应体手机号已脱敏 @P1',async({request})=>{
 const r=await postForm(request);expect(r.status()).toBe(302);
 const location=r.headers().location;expect(location).toMatch(/\/registration\/success\/REG-/);
 const page=await request.get(location,{maxRedirects:0});expect(page.status()).toBe(200);
 const html=await page.text();
 expect(html).toContain('138****0001');
 expect(html).not.toContain('13800000001');
 expect((await state(request)).records).toBe(1);
});
