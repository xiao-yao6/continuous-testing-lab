import {test,expect} from '@playwright/test';
test('TC_L10N_01 REQ-08 同一UTC时刻在两地正确显示 @P1',async({page},info)=>{
 await page.goto('/localization.html');const en=info.project.name==='locale-en';
 await expect(page.locator('html')).toHaveAttribute('lang',en?'en-US':'zh-CN');
 await expect(page.locator('#deadline')).toHaveAttribute('datetime','2026-06-01T00:30:00Z');
 await expect(page.locator('#deadline')).toHaveText(en?'05/31/2026 20:30':'2026-06-01 08:30');
 await page.screenshot({path:`reports/locale-${en?'en':'zh'}.png`,fullPage:true});
});
test('TC_L10N_02 REQ-08 长文案在390px视口可操作 @P1',async({page},info)=>{
 await page.goto('/localization.html');const en=info.project.name==='locale-en';
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 const button=page.getByRole('button');await expect(button).toBeVisible();await button.click();
 await expect(page.getByRole('status')).toHaveText(en?'Deadline acknowledged':'已确认截止时间');
});
