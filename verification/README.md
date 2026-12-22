# 制作者实测说明

验证日期：2026-12-08。本目录供教师核对实验包可运行性，不能替代学生自己的证据。

- macOS arm64，Maven 3.9 系列，Node.js 24.22.3，Playwright 1.64.1，Chromium。
- baseline：Java 21.0.10，6项JUnit通过；17项Playwright全部通过，退出码0。
- seeded：同环境，6项JUnit通过；13项通过、4项失败，退出码1，门禁拒绝。四个失败项对应两处植入根因。
- repaired：恢复两处正确规则后，6项JUnit和17项Playwright全部通过。
- jdk17：又以Java 17.0.12构建并启动应用，6项JUnit与17项Playwright全部通过。
- gate-self-check.json：验证门禁对缺失结果、空结果、跳过和不稳定重试均返回失败。

远程GitHub Actions、学校MeterSphere及Windows环境没有在本次制作者核验中执行；配置和操作路径已提供，课堂中须按实际环境完成并留痕。Node20/22是课堂建议环境，本次本机用Node24运行。

## 查看实测报告

安装npm依赖后，从实验根目录运行：

```text
npx playwright show-report verification/baseline/reports/html
npx playwright show-report verification/seeded/reports/html
npx playwright show-report verification/repaired/reports/html
```

每轮还包含JSON原始结果、门禁、源码快照和JUnit结果；seeded/test-results保留失败截图与trace。
初始两轮质量门禁文件为原始运行记录；交付版随后补强“未登记用例”和计划分母检查，其结果见repaired与jdk17。
