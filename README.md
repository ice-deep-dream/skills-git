# Git 操作助手

> 辅助 AI 进行 git 操作的 Skill

## 核心理念

1. **安全第一** - 不自动提交，等待用户指令
2. **规范提交** - 遵循 commit 规范
3. **简洁描述** - 不超过10个单词

## Commit 规范

格式：`type: description`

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

### 1. 查看状态 `status`

```bash
git status
git log --oneline -5
git branch --show-current
```

### 2. 创建提交 `commit`

```
1. 查看状态 → git status
2. 添加文件 → git add <files>
3. 创建提交 → git commit -m "type: desc"
```

### 3. 分支管理 `branch`

- `create` - 创建分支
- `switch` - 切换分支
- `delete` - 删除分支
- `list` - 列出分支

### 4. 推送 `push`

```
git push origin <branch>
git push -u origin <branch>  # 首次推送
```

### 5. 拉取 `pull`

```
git pull origin <branch>
```

---

## 使用流程

### 提交流程

```
1. 调用 status 查看状态
2. 确认变更内容
3. 调用 commit 创建提交
4. 等待用户指令推送
```

### 推送流程

```
1. 调用 push 准备推送
2. 返回待确认命令
3. 用户确认后执行 doPush
```

---

## 注意事项

1. **不自动提交** - 所有 git 操作等待用户指令
2. **简洁描述** - commit message 不超过10个单词
3. **先查状态** - 提交前先查看 git status
4. **检查远程** - 推送前确认远程配置

---

## 远程配置

```
git remote add origin git@github.com:xxx/xxx.git
git remote -v
```

---

**安全第一，等待指令！**