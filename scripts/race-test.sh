#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────
#  🔥 7회차 하이라이트
#
#  같은 시간대 예약을 동시에 여러 개 쏩니다.
#  코드에 중복 검사가 있어도 여러 건이 들어갑니다.
#  그게 이 스크립트의 목적입니다.
#
#  사용법: ./scripts/race-test.sh <JWT토큰> <시설ID> <슬롯ID>
# ─────────────────────────────────────────────────────────

API="${API_URL:-http://localhost:4000}"
TOKEN="$1"
FACILITY="$2"
SLOT="$3"
COUNT="${4:-5}"   # 기본 5개. 2개로는 재현이 안 될 수 있습니다.

if [ -z "$TOKEN" ] || [ -z "$FACILITY" ] || [ -z "$SLOT" ]; then
  echo "사용법: ./scripts/race-test.sh <JWT토큰> <시설ID> <슬롯ID> [요청개수]"
  exit 1
fi

echo "🔥 $COUNT 개의 예약 요청을 동시에 발사합니다..."
echo ""

for i in $(seq 1 "$COUNT"); do
  curl -s -o /dev/null -w "요청 $i → HTTP %{http_code}\n" \
    -X POST "$API/reservations" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN" \
    -d "{\"facilityId\":\"$FACILITY\",\"slotId\":\"$SLOT\"}" &
done

wait

echo ""
echo "─────────────────────────────────────────"
echo "  201 이 두 개 이상이면 경쟁 상태입니다."
echo "  Prisma Studio 를 열어 직접 확인해보세요:"
echo "     pnpm db:studio"
echo "─────────────────────────────────────────"
