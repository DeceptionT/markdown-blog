#!/usr/bin/env bash
set -euo pipefail

REPO_NAME="${1:-markdown-blog}"
VISIBILITY="${2:-public}"

if ! gh auth status >/dev/null 2>&1; then
  echo "未登录 GitHub。请先运行: gh auth login"
  exit 1
fi

if git remote get-url github >/dev/null 2>&1; then
  echo "远程仓库 github 已存在，正在推送..."
  git push -u github main
  exit 0
fi

echo "正在 GitHub 上创建仓库: ${REPO_NAME} (${VISIBILITY})"
gh repo create "${REPO_NAME}" \
  --"${VISIBILITY}" \
  --source=. \
  --remote=github \
  --push \
  --description "支持 Markdown 写作与展示的个人博客"

echo "同步完成。仓库地址:"
gh repo view "${REPO_NAME}" --json url -q .url
