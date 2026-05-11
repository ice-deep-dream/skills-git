/**
 * Git 操作助手 Skill
 * 辅助 AI 进行 git 操作
 */

const { execSync } = require('child_process');
const path = require('path');

/**
 * 执行 git 命令
 */
function gitExec(command, cwd = process.cwd()) {
  try {
    return execSync(`git ${command}`, {
      cwd,
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe']
    }).trim();
  } catch (error) {
    return { error: error.message };
  }
}

/**
 * 查看 git 状态
 */
async function status(projectRoot) {
  console.log('📋 查看 git 状态...\n');

  const status = gitExec('status', projectRoot);
  const log = gitExec('log --oneline -5', projectRoot);
  const branch = gitExec('branch --show-current', projectRoot);

  console.log(`当前分支: ${branch}`);
  console.log('\n状态:');
  console.log(status);
  console.log('\n最近提交:');
  console.log(log);

  return {
    success: true,
    branch,
    status,
    log
  };
}

/**
 * 创建提交
 * @param {string} projectRoot - 项目根目录
 * @param {object} options - 选项
 * @param {string} options.type - commit 类型 (feat/fix/docs/style/refactor/test/chore)
 * @param {string} options.message - commit 描述（不超过10个单词）
 * @param {string[]} options.files - 要添加的文件列表，默认所有
 */
async function commit(projectRoot, options) {
  const { type = 'chore', message = 'update', files = [] } = options;

  // 格式化 commit message
  const commitMsg = `${type}: ${message}`;

  // 检查描述长度
  const words = commitMsg.split(' ');
  if (words.length > 10) {
    console.warn('⚠️ commit 描述超过10个单词，建议简化');
  }

  console.log(`📝 准备提交: "${commitMsg}"`);

  // 添加文件
  if (files.length > 0) {
    for (const file of files) {
      gitExec(`add "${file}"`, projectRoot);
      console.log(`  + ${file}`);
    }
  } else {
    gitExec('add -A', projectRoot);
    console.log('  + 所有文件');
  }

  // 查看暂存状态
  const stagedStatus = gitExec('status --short', projectRoot);
  console.log('\n暂存状态:');
  console.log(stagedStatus);

  // 创建提交
  const result = gitExec(`commit -m "${commitMsg}"`, projectRoot);

  console.log('\n✓ 提交完成');
  console.log(result);

  return {
    success: true,
    message: commitMsg,
    result
  };
}

/**
 * 分支管理
 * @param {string} projectRoot - 项目根目录
 * @param {object} options - 选项
 * @param {string} options.action - 操作 (create/switch/delete/list)
 * @param {string} options.name - 分支名
 */
async function branch(projectRoot, options) {
  const { action = 'list', name = '' } = options;

  console.log(`🌿 分支操作: ${action}`);

  let result;

  switch (action) {
    case 'create':
      if (!name) return { error: '需要分支名' };
      result = gitExec(`branch "${name}"`, projectRoot);
      console.log(`✓ 创建分支: ${name}`);
      break;

    case 'switch':
      if (!name) return { error: '需要分支名' };
      result = gitExec(`checkout "${name}"`, projectRoot);
      console.log(`✓ 切换到分支: ${name}`);
      break;

    case 'delete':
      if (!name) return { error: '需要分支名' };
      result = gitExec(`branch -d "${name}"`, projectRoot);
      console.log(`✓ 删除分支: ${name}`);
      break;

    case 'list':
    default:
      result = gitExec('branch -a', projectRoot);
      console.log('\n所有分支:');
      console.log(result);
      break;
  }

  return {
    success: true,
    action,
    name,
    result
  };
}

/**
 * 推送到远程
 * @param {string} projectRoot - 项目根目录
 * @param {object} options - 选项
 * @param {string} options.remote - 远程名，默认 origin
 * @param {string} options.branch - 分支名，默认当前分支
 * @param {boolean} options.setUpstream - 是否设置上游，默认 false
 */
async function push(projectRoot, options = {}) {
  const { remote = 'origin', branch = '', setUpstream = false } = options;

  // 获取当前分支
  const currentBranch = branch || gitExec('branch --show-current', projectRoot);

  console.log(`🚀 准备推送到 ${remote}/${currentBranch}`);
  console.log('⚠️ 等待用户确认...');

  return {
    success: false,
    message: '需要用户确认才能推送',
    pending: true,
    command: setUpstream
      ? `git push -u ${remote} ${currentBranch}`
      : `git push ${remote} ${currentBranch}`
  };
}

/**
 * 执行推送（用户确认后）
 */
async function doPush(projectRoot, options = {}) {
  const { remote = 'origin', branch = '', setUpstream = false } = options;

  const currentBranch = branch || gitExec('branch --show-current', projectRoot);

  const command = setUpstream
    ? `push -u ${remote} ${currentBranch}`
    : `push ${remote} ${currentBranch}`;

  console.log(`🚀 执行: git ${command}`);
  const result = gitExec(command, projectRoot);

  console.log('✓ 推送完成');
  console.log(result);

  return {
    success: true,
    result
  };
}

/**
 * 从远程拉取
 */
async function pull(projectRoot, options = {}) {
  const { remote = 'origin', branch = '' } = options;

  const currentBranch = branch || gitExec('branch --show-current', projectRoot);

  console.log(`📥 拉取 ${remote}/${currentBranch}`);
  const result = gitExec(`pull ${remote} ${currentBranch}`, projectRoot);

  console.log('✓ 拉取完成');
  console.log(result);

  return {
    success: true,
    result
  };
}

/**
 * 添加远程仓库
 */
async function addRemote(projectRoot, options) {
  const { name = 'origin', url } = options;

  if (!url) {
    return { error: '需要远程仓库 URL' };
  }

  console.log(`🔗 添加远程仓库: ${name} -> ${url}`);
  const result = gitExec(`remote add ${name} ${url}`, projectRoot);

  console.log('✓ 远程仓库添加完成');

  return {
    success: true,
    name,
    url,
    result
  };
}

/**
 * 查看远程仓库
 */
async function getRemotes(projectRoot) {
  const result = gitExec('remote -v', projectRoot);

  console.log('📡 远程仓库:');
  console.log(result);

  return {
    success: true,
    result
  };
}

/**
 * 自动生成 commit message
 * 根据变更内容自动判断 type
 */
function suggestCommitMessage(projectRoot) {
  const status = gitExec('status --short', projectRoot);

  // 简单规则判断
  if (status.includes('test/') || status.includes('.test.') || status.includes('.spec.')) {
    return 'test: update tests';
  }
  if (status.includes('docs/') || status.includes('.md')) {
    return 'docs: update documentation';
  }
  if (status.includes('package.json') || status.includes('config')) {
    return 'chore: update config';
  }
  if (status.includes('fix') || status.includes('bug')) {
    return 'fix: fix bug';
  }

  return 'feat: add new feature';
}

/**
 * 执行 gh 命令（GitHub CLI）
 */
function ghExec(command, cwd = process.cwd()) {
  try {
    return execSync(`gh ${command}`, {
      cwd,
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe']
    }).trim();
  } catch (error) {
    return { error: error.message };
  }
}

/**
 * 创建 GitHub Issue
 * @param {string} projectRoot - 项目根目录
 * @param {object} options - 选项
 * @param {string} options.type - Issue 类型 (feat/fix/refactor/discuss)
 * @param {string} options.title - Issue 标题
 * @param {string} options.body - Issue 内容
 * @param {string[]} options.labels - 标签
 */
async function createIssue(projectRoot, options) {
  const { type = 'feat', title, body = '', labels = [] } = options;

  if (!title) {
    return { error: '需要 Issue 标题' };
  }

  // 格式化标题
  const issueTitle = `${type}: ${title}`;

  // 生成 Issue 内容
  const issueBody = generateIssueBody(type, body);

  console.log(`📋 准备创建 Issue: "${issueTitle}"`);
  console.log('\n内容预览:');
  console.log('─'.repeat(40));
  console.log(issueBody);
  console.log('─'.repeat(40));

  // 构建 gh 命令
  let command = `issue create --title "${issueTitle}" --body "${issueBody.replace(/"/g, '\\"')}"`;

  if (labels.length > 0) {
    command += ` --label "${labels.join(',')}"`;
  }

  return {
    success: false,
    message: '需要用户确认才能创建 Issue',
    pending: true,
    command: `gh ${command}`,
    title: issueTitle,
    body: issueBody
  };
}

/**
 * 执行创建 Issue（用户确认后）
 */
async function doCreateIssue(projectRoot, options) {
  const { type = 'feat', title, body = '', labels = [] } = options;

  const issueTitle = `${type}: ${title}`;
  const issueBody = generateIssueBody(type, body);

  let command = `issue create --title "${issueTitle}" --body "${issueBody.replace(/"/g, '\\"')}"`;

  if (labels.length > 0) {
    command += ` --label "${labels.join(',')}"`;
  }

  console.log(`📋 创建 Issue: "${issueTitle}"`);
  const result = ghExec(command, projectRoot);

  console.log('✓ Issue 创建完成');
  console.log(result);

  return {
    success: true,
    url: result,
    title: issueTitle
  };
}

/**
 * 生成 Issue 内容
 */
function generateIssueBody(type, customBody) {
  if (customBody) {
    return customBody;
  }

  const templates = {
    feat: `## 背景
【为什么要添加这个功能】

## 功能描述
【具体功能内容】

## 实现方案
【计划如何实现】

## 影响范围
【受影响的模块】`,

    fix: `## 问题描述
【Bug 的具体表现】

## 复现步骤
1. 步骤1
2. 步骤2
3. 步骤3

## 预期结果
【正确的行为应该是什么】

## 实际结果
【当前错误的行为】

## 修复方案
【计划如何修复】`,

    refactor: `## 重构原因
【为什么要重构】

## 重构内容
【具体重构哪些部分】

## 影响范围
【受影响的模块和功能】

## 风险评估
【可能的风险和应对方案】`,

    discuss: `## 讨论主题
【具体讨论的内容】

## 当前情况
【目前的状态】

## 可选方案
1. 方案一
2. 方案二

## 需要讨论的问题
【具体需要讨论的点】`
  };

  return templates[type] || templates.feat;
}

/**
 * 列出 Issues
 */
async function listIssues(projectRoot, options = {}) {
  const { state = 'open', limit = 10 } = options;

  const result = ghExec(`issue list --state ${state} --limit ${limit}`, projectRoot);

  console.log(`📋 Issues (${state}):`);
  console.log(result);

  return {
    success: true,
    result
  };
}

/**
 * 查看 Issue 详情
 */
async function viewIssue(projectRoot, issueNumber) {
  const result = ghExec(`issue view ${issueNumber}`, projectRoot);

  console.log(`📋 Issue #${issueNumber}:`);
  console.log(result);

  return {
    success: true,
    result
  };
}

// 导出命令
module.exports = {
  status,
  commit,
  branch,
  push,
  doPush,
  pull,
  addRemote,
  getRemotes,
  suggestCommitMessage,
  gitExec,
  // Issue 相关
  createIssue,
  doCreateIssue,
  listIssues,
  viewIssue,
  generateIssueBody
};