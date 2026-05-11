# Git 操作助手

> 辅助 AI 进行 git 操作的 Skill

## 核心理念

1. **先 Issue 后开发** - 重要变更先创建 Issue 讨论
2. **安全第一** - 不自动提交，等待用户指令
3. **规范提交** - 遵循 commit 规范
4. **简洁描述** - 不超过10个单词

---

## Issue 规范 ⭐ 重要变更必须先创建

**必须创建 Issue 的情况**：
- 重要功能新增/修改
- Bug 修复
- 架构变更
- 需要讨论的设计决策

### Issue 标题格式

| 前缀 | 用途 | 示例 |
|------|------|------|
| feat | 新功能 | `feat: 简化目录结构` |
| fix | Bug修复 | `fix: 修复登录失败` |
| refactor | 重构 | `refactor: 重构模板系统` |
| discuss | 讨论 | `discuss: 是否需要部署运维目录` |

### Issue 内容模板

```markdown
## 背景
【为什么要做这个变更】

## 变更内容
- 变更点1
- 变更点2

## 影响范围
【受影响的模块或功能】

## 风险评估
【可能的风险和应对方案】
```

---

## Commit 规范

格式：`type: description`（不超过10个单词）

| type | 说明 | 示例 |
|------|------|------|
| feat | 新功能 | `feat: add dashboard panel` |
| fix | 修复 Bug | `fix: prevent null token error` |
| docs | 文档更新 | `docs: add installation guide` |
| style | 代码格式 | `style: format code` |
| refactor | 重构 | `refactor: simplify logic` |
| test | 测试 | `test: add unit tests` |
| chore | 构建/工具 | `chore: update dependencies` |

---

## 核心功能

### 1. 创建 Issue `issue`

```bash
gh issue create --title "type: title" --body "content"
```

**必须创建 Issue 的情况**：
- 重要功能新增/修改
- Bug 修复
- 架构变更

### 2. 查看状态 `status`

```bash
git status
git log --oneline -5
```

### 3. 创建提交 `commit`

```
1. 查看状态 → git status
2. 添加文件 → git add <files>
3. 创建提交 → git commit -m "type: desc"
```

### 4. 分支管理 `branch`

- `create` - 创建分支
- `switch` - 切换分支
- `delete` - 删除分支
- `list` - 列出分支

### 5. 推送 `push`

```
git push origin <branch>
git push -u origin <branch>  # 首次推送
```

### 6. 拉取 `pull`

```
git pull origin <branch>
```

---

## 工作流程

### 标准流程（重要变更）

```
1. 创建 Issue → 讨论确认
2. 开发代码 → 本地测试
3. 查看状态 → git status
4. 创建提交 → git commit
5. 等待指令 → 推送
```

### 快速流程（小改动）

```
1. 查看状态 → git status
2. 添加文件 → git add
3. 创建提交 → git commit
4. 等待指令 → 推送
```

---

## 注意事项

1. **先 Issue 后开发** - 重要变更先创建 Issue 讨论
2. **不自动提交** - 所有 git 操作等待用户指令
3. **简洁描述** - commit message 不超过10个单词
4. **先查状态** - 提交前先查看 git status
5. **检查远程** - 推送前确认远程配置

---

**安全第一，先 Issue 后开发！**