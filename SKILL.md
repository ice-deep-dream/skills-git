---
name: git
version: 1.0.0
description: Git 操作助手 - 辅助 AI 进行 git 操作（提交、分支、远程等）
author: AI Assistant
license: MIT
keywords:
  - git
  - commit
  - branch
  - push
  - pull
commands:
  - name: status
    description: 查看 git 状态
  - name: commit
    description: 创建提交（遵循 commit 规范）
  - name: branch
    description: 分支管理
  - name: push
    description: 推送到远程
  - name: pull
    description: 从远程拉取
permissions:
  - shell:exec
usage_notes: |
  ## Commit 规范
  
  格式：`type: description`（不超过10个单词）
  
  | type | 说明 |
  |------|------|
  | feat | 新功能 |
  | fix | 修复 Bug |
  | docs | 文档更新 |
  | style | 代码格式 |
  | refactor | 重构 |
  | test | 测试 |
  | chore | 构建/工具 |
  
  ## 注意事项
  
  1. **不自动提交** - 等待用户指令
  2. **简洁描述** - 不超过10个单词
  3. **检查状态** - 提交前先查看状态
---

# Git 操作助手

> **辅助 AI 进行 git 操作**

## 核心功能

### 1. 查看状态 `status`

```bash
git status
git log --oneline -5
```

### 2. 创建提交 `commit`

遵循 commit 规范，简洁描述：

```
feat: add user login
fix: prevent null token error
docs: update readme
```

### 3. 分支管理 `branch`

```bash
git branch <name>      # 创建分支
git checkout <name>    # 切换分支
git branch -d <name>   # 删除分支
```

### 4. 推送 `push`

```bash
git push origin <branch>
git push -u origin <branch>  # 首次推送
```

### 5. 拉取 `pull`

```bash
git pull origin <branch>
```

---

## Commit 规范

| type | 说明 | 示例 |
|------|------|------|
| feat | 新功能 | `feat: add dashboard` |
| fix | 修复 Bug | `fix: prevent null error` |
| docs | 文档更新 | `docs: update install` |
| style | 代码格式 | `style: format code` |
| refactor | 重构 | `refactor: simplify logic` |
| test | 测试 | `test: add unit tests` |
| chore | 构建/工具 | `chore: update deps` |

---

## 工作流程

### 提交流程

```
1. 查看状态 → git status
2. 添加文件 → git add <files>
3. 创建提交 → git commit -m "type: desc"
4. 等待用户指令推送
```

### 分支流程

```
1. 创建分支 → git branch <name>
2. 切换分支 → git checkout <name>
3. 开发提交 → ...
4. 合并/推送 → 等待指令
```

---

## 注意事项

1. **不自动提交** - 所有 git 操作等待用户指令
2. **简洁描述** - commit message 不超过10个单词
3. **先查状态** - 提交前先查看 git status
4. **检查远程** - 推送前确认远程配置

---

**安全第一，等待指令！**