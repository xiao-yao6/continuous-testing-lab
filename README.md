# 第十四至十六讲综合实验包

主题：在线报名系统自动化测试、缺陷闭环与持续质量保障。
适用 Java 17+、Maven 3.9+、Node.js 20/22 LTS；首次构建、npm 依赖与 Chromium 下载需要联网。所有命令从本目录执行，Windows PowerShell 同样适用。不要放到其他项目的 node_modules 或 app 目录中执行。

## 第一次运行

```text
java -version
mvn -version
node --version
npm ci
npx playwright install chromium
npm run verify
npm run archive -- baseline
npm run report
```

`verify` 会先运行 6 项 JUnit 测试，再构建 Java 服务、检查 TypeScript、自动启动本组的 18080 服务并执行 17 项浏览器/HTTP 表单测试，最后生成门禁结果。退出码 0 才表示这条自动化链通过。固定 `workers=1`、`retries=0`，每个报名测试前复位；不要让多组共享同一服务实例。本机已有 18080 服务时，先停止它，配置不会静默复用旧服务。测试结束服务自动关闭，H2 内存数据消失。

## 三轮对照

```text
npm run seed
npm run verify
npm run archive -- seeded
```

seed 会把姓名最短长度从 2 改成 1，并错误放宽手机号第二位，属于教学植入缺陷。预期 4 项测试失败、自动化门禁拒绝。这是两个缺陷在 UI 和 HTTP 两层各被发现一次，不能记成四个缺陷。先保留失败截图、trace 和缺陷单，再由另一位成员评审修复。学生应自行修改 RegistrationForm.java，并保存提交差异。

```text
npm run verify
npm run archive -- repaired
```

`npm run restore` 仅为教师恢复参考正确版，不是学生完成修复的证据。切换或修改源码后一定重新 verify；只运行 npm test 不会重建 Java。

## 学生必须完成的工作

1. 先分析 docs/requirements.md 中 REQ-09，再完成对应的小功能开发与代码评审。
2. 从 REQ-01 至 REQ-08 识别等价类、边界、判定条件和业务场景，审查已有标准用例。
3. 增补至少 4 条标准用例，其中至少 2 条直接验证 REQ-09，并实现至少 2 条 UI、1 条 HTTP 测试；第四条层次自定。新增标题带唯一 TC_STU_编号，追加到 e2e/required-cases.json，避免门禁遗漏。不能只增加数量而不增加有效覆盖。
4. 完成 baseline → seeded → repaired 三轮证据、两张缺陷单及复测关闭。
5. 配置 CI、核验本地化组件、计算指标并作出人工发布决定。若暂无仓库权限，保留本地连续执行证据并明确“远程 CI 未执行”，由教师后续补验。

## 目录

- app/：已有 Java Web 系统与 6 项 JUnit 测试。
- e2e/：Page Object、JSON 数据驱动、HTTP 表单测试、本地化测试与必测清单。
- scripts/：构建、执行、门禁、缺陷植入和证据归档。
- .github/workflows/quality.yml：仓库根目录下的 GitHub Actions 配置；失败也上传证据，不自动部署。
- templates/：标准用例示例与空表、需求追溯、缺陷、执行、环境、评审和 AI 审核 CSV。
- docs/：实验指导书、报告模板、需求基线与范围。
- examples/：教学拟例，均不参加自动测试。
- verification/：制作者在交付前的实测结果，不能作为学生自己的实验结果。

## 报告与定位

`reports/html/index.html` 为可交互报告（用 npm run report 打开）；`reports/results.json` 为原始执行结果；`reports/quality-gate.json` 为门禁；`test-results/` 保留失败截图与 trace.zip；`app/target/surefire-reports/` 为 JUnit 结果。每轮结束先 archive，再开始下一轮，避免后续运行覆盖报告。

单例调试：`npx playwright test --project=chromium --grep TC_UI_02`。这种筛选执行可用于定位，不能冒充完整验收；`npm run gate` 会拒绝缺少必测项的结果。Trace 用 `npx playwright show-trace "实际的trace.zip路径"` 打开。

## 范围声明

这是对前期 Java Web Playwright 教学样例的独立扩展副本；不覆盖旧项目，也不兼容第十一至十三讲 REST 性能测试包的接口名称。这里 POST /register 接收表单并返回 HTML/重定向，不是 JSON 接口。

仅允许本机隔离教学使用，测试数据全部人工构造，不代表真实身份；身份证仅验证格式，不验地区、生日与校验位。/test-support 仅在 test profile 开放且会清空本实验 H2 数据。手机号与用户名规则是课堂约定。参考系统尚未实现取消报名、完整多语言、跨节点并发能力等功能，不得宣称已验证。

详细任务和评分见 docs 中两份 Word 文档。
