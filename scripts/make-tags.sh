#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────
#  선생님 전용. 사전 실습하면서 각 시점에 태그를 찍습니다.
#
#  사용법:  ./scripts/make-tags.sh d03-01-block1
#
#  회차당 7개, 총 61개를 만들게 됩니다.
#  (dNN-end 와 d(NN+1)-00-start 는 같은 시점이라 하나로 씁니다)
# ─────────────────────────────────────────────────────────
set -e
TAG="$1"
if [ -z "$TAG" ]; then
  echo "사용법: ./scripts/make-tags.sh d03-01-block1"
  echo ""
  echo "한 회차의 태그 7개:"
  echo "  dNN-00-start    수업 시작"
  echo "  dNN-01-block1   블록1 끝"
  echo "  dNN-02-fill1    빈칸① 정답 반영"
  echo "  dNN-03-block2   블록2 끝"
  echo "  dNN-04-fill2    빈칸② 정답 반영"
  echo "  dNN-05-block3   블록3 끝"
  echo "  dNN-end         회차 종료"
  exit 1
fi
git add -A
git commit -m "chore: ${TAG} 시점 저장" || echo "(변경 없음)"
git tag -f "$TAG"
git push origin main --force-with-lease
git push origin "$TAG" --force
echo "✅ $TAG 태그를 푸시했습니다."
