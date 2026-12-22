import { expect, type APIRequestContext } from '@playwright/test';
export const applicant = { name:'测试学生', idCard:'999999200001010010', phone:'13800000001' };
export async function reset(request: APIRequestContext, remaining = 2) {
 expect((await request.post('/test-support/reset')).ok()).toBeTruthy();
 expect((await request.post(`/test-support/sessions/session-a/remaining/${remaining}`)).ok()).toBeTruthy();
 const s = await state(request); expect(s.records).toBe(0); expect(s.remaining).toBe(remaining);
}
export async function state(request: APIRequestContext) {
 const r = await request.get('/test-support/state'); expect(r.ok()).toBeTruthy();
 return await r.json() as {capacity:number;registeredCount:number;remaining:number;records:number};
}
export async function postForm(request: APIRequestContext, overrides: Record<string,string> = {}) {
 const page = await request.get('/register');
 const html = await page.text();
 const token = html.match(/name="_csrf"[^>]*value="([^"]+)"/)?.[1];
 expect(token, 'GET 表单应返回 CSRF token').toBeTruthy();
 return await request.post('/register', { form: {...applicant, sessionId:'session-a', agreed:'true', _csrf:token!, ...overrides}, maxRedirects:0 });
}
