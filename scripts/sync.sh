#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────
#  낙오자 구제 장치. 수업 중 가장 많이 쓰는 명령입니다.
#
#  사용법:  ./scripts/sync.sh d03-02-fill1
#
#  어디서 꼬였든 해당 시점의 정답 상태로 즉시 복귀합니다.
#  ⚠️ 지금 작업 내용은 사라집니다. 그게 목적입니다.
# ─────────────────────────────────────────────────────────
set -e

TAG="$1"

if [ -z "$TAG" ]; then
  echo "사용법: ./scripts/sync.sh <태그이름>"
  echo ""
  echo "사용 가능한 태그:"
  git tag | grep '^d[0-9]' | sort
  exit 1
fi

if ! git remote | grep -q '^upstream$'; then
  echo "❌ upstream 이 없습니다. 먼저 아래를 실행하세요:"
  echo "   git remote add upstream https://github.com/<선생님계정>/dorm-booking-course.git"
  exit 1
fi

echo "📥 선생님 저장소에서 최신 태그를 받아옵니다..."
git fetch upstream --tags --force

echo "⚠️  현재 작업 내용이 사라집니다. 계속하려면 Enter, 취소하려면 Ctrl+C"
read -r

git reset --hard "$TAG"
echo ""
echo "✅ $TAG 상태로 복귀했습니다."
echo "   pnpm install 이 필요할 수 있습니다."
