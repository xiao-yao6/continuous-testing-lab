import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
 testDir: './e2e/tests', fullyParallel: false, workers: 1, retries: 0,
 forbidOnly: !!process.env.CI, timeout: 20000, expect: { timeout: 4000 },
 outputDir: 'test-results',
 reporter: [['list'], ['html', { outputFolder: 'reports/html', open: 'never' }],
   ['json', { outputFile: 'reports/results.json' }], ['junit', { outputFile: 'reports/e2e-junit.xml' }]],
 use: { baseURL: 'http://127.0.0.1:18080', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
 projects: [
  { name: 'chromium', testIgnore: '**/localization.spec.ts', use: { ...devices['Desktop Chrome'] } },
  { name: 'locale-zh', testMatch: '**/localization.spec.ts', use: { ...devices['Desktop Chrome'], locale: 'zh-CN', timezoneId: 'Asia/Shanghai', viewport: {width: 390,height: 844} } },
  { name: 'locale-en', testMatch: '**/localization.spec.ts', use: { ...devices['Desktop Chrome'], locale: 'en-US', timezoneId: 'America/New_York', viewport: {width: 390,height: 844} } }
 ],
 webServer: { command: 'java -jar app/target/online-registration-1.0.0.jar --spring.profiles.active=test',
   url: 'http://127.0.0.1:18080/register', reuseExistingServer: false, timeout: 120000,
   stdout: 'pipe', stderr: 'pipe' }
});
