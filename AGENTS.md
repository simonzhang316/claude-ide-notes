# claude-ide-notes — 欣然的 Claude Code 学习笔记站

- VitePress 站点，Cloudflare Pages 自动部署（**merge 到 main = 上线**）
- 内容是中文 markdown 笔记；`.vitepress/` 是主题与配置
- 消费者 = 欣然本人（个人项目）

## 工作流（硬约束，git hooks 强制）

- **禁止在 main 上直接提交或直推 main**（pre-commit / pre-push hook 会拒绝）
- 所有改动：`git checkout -b task/xxx|fix/xxx` → 提交 → push 分支 → PR → CI 绿（build 通过）→ squash 合并
- 本仓库无测试，验证标准 = `npm run build` 成功 + 改动页面在 `npm run preview` 里人眼确认
- 修 bug 是修根因，不准删除功能来消除症状
- 新 clone / hooks 失效时执行一次：`npm run hooks:install`
- 开发与审核的完整过程规范：读 `.claude/skills/dev-flow/SKILL.md`

## Ponytail

- 涉及代码/配置的任务（主题、.vitepress、脚本）必须读取并遵循 `.claude/skills/ponytail/SKILL.md`（默认 full）；纯 markdown 内容编辑不强制
