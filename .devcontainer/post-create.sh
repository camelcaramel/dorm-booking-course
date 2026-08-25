#!/usr/bin/env bash
# Codespace가 처음 켜질 때 딱 한 번 실행됩니다.
# 학생이 아무것도 설치하지 않아도 되게 만드는 것이 목적입니다.
set -e

echo "──────────────────────────────────────────"
echo "  개발 환경을 준비하고 있습니다. 2~3분 걸립니다."
echo "──────────────────────────────────────────"

corepack enable
corepack prepare pnpm@9 --activate

pnpm install --frozen-lockfile || pnpm install

if [ ! -f .env ]; then
  cp .env.example .env
  echo "✅ .env 파일을 만들었습니다. (.env.example 복사본)"
fi

pnpm exec husky init 2>/dev/null || true

echo ""
echo "✅ 준비 완료!"
echo ""
echo "   확인:  pnpm -v"
echo "   실행:  pnpm dev"
echo ""
