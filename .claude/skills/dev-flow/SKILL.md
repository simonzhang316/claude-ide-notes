---
name: dev-flow
description: 本仓库的开发与审核流程规范。任何改动仓库文件的任务（内容、主题、配置）开工前必读；hooks 强制的硬约束见 AGENTS.md。
---

# dev-flow — 开发与审核流程

两个环节。单 agent 独立干活时两个环节都由你自己走完，但顺序不能省。

## 开发环节

1. **开 issue（理解核实的实体）**：读相关文件和现有写法后，用 `gh issue create` 把需求复述 + done condition（做对了长什么样）+ 范围写成 issue。不明确就先问再开；不准带着模糊开工。无豁免，小改动也开
2. **隔离**：`git checkout -b task/<issue号>-xxx`（修 bug 用 `fix/<issue号>-xxx`）。直改 main 会被 hook 物理弹回
3. **Ponytail 前置**（代码/配置类任务）：写之前过一遍 YAGNI 阶梯——这段代码有没有必要存在
4. **开发**：最小 diff、匹配现有风格（笔记的行文风格同样算风格）、不顺手重构无关内容
5. **自测**：`npm run build` 必须成功；改动的页面用 `npm run preview` 实际打开看一眼，不许"应该没问题"
6. 本地 commit → push 分支 → `gh pr create`（body 首行写 `Fixes #<issue号>`，再写清改了什么 + 怎么验证的；merge 时 issue 自动关闭）

## 审核环节

1. **对规格**：done condition 逐条实测，不看 diff 脑补
2. **审 diff**：`git diff main...HEAD`。三个一票否决：范围越权、删功能消症状、（有测试的仓库）改测试迁就实现
3. **独立验证**：重新跑 build + preview，亲眼看渲染结果
4. **判定**：通过 → 等 CI 绿 → `gh pr merge --squash --delete-branch`；有问题 → 具体反馈打回，审核方不代劳修改
5. **部署确认**：merge 即触发 Cloudflare Pages 部署，等构建完成后访问线上站点确认页面正常；确认对应 issue 已被 PR 自动关闭
6. **洁癖收尾**：涉及结构/约定变化的，同步更新 AGENTS.md 或相关文档；写三行复盘（根因 / 学到什么 / 流程哪里卡）
7. **汇报**：做了什么、验证结果、遗留问题
8. 等用户确认 → 清理本地分支

## 红线

- 不碰 `.gitignore` 忽略的产物目录；不提交 node_modules
- 不安装新依赖（需要就先问）
- 密钥/token 不进代码、不进 commit
