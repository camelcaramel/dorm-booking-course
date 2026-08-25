#!/usr/bin/env bash
# DB를 깨끗한 초기 상태로 되돌립니다.
# 실습 중 데이터가 엉키면 이걸 돌리세요.
set -e
echo "⚠️  DB의 모든 데이터가 삭제됩니다. Enter로 계속, Ctrl+C로 취소"
read -r
pnpm --filter api prisma migrate reset --force
echo "✅ 초기 데이터(시설 5개 + 유저 3명)로 되돌렸습니다."
