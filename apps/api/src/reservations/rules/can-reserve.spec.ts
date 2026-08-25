/**
 * 4회차: 이 파일을 canReserve 구현보다 "먼저" 씁니다.
 *
 * 먼저 실행하면 전부 빨간불입니다. 그게 정상입니다.
 * 통과하는 걸 확인해야 테스트가 진짜인지 압니다.
 */
import { canReserve } from './can-reserve';

const NOW = new Date('2026-03-10T09:00:00+09:00');
const 미래 = new Date('2026-03-10T14:00:00+09:00');
const 과거 = new Date('2026-03-10T07:00:00+09:00');

const 기본 = {
  now: NOW,
  requestedStartsAt: 미래,
  slotReservations: [],
  myReservationsToday: [],
};

describe('예약 가능 여부', () => {
  it('아무 문제 없으면 허용한다', () => {
    expect(canReserve(기본)).toEqual({ ok: true });
  });

  it('과거 시간대는 거절한다', () => {
    const r = canReserve({ ...기본, requestedStartsAt: 과거 });
    expect(r).toEqual({ ok: false, reason: 'PAST_SLOT' });
  });

  it('이미 예약된 시간대면 거절한다', () => {
    const r = canReserve({
      ...기본,
      slotReservations: [{ slotStartsAt: 미래, status: 'ACTIVE' }],
    });
    expect(r).toEqual({ ok: false, reason: 'SLOT_TAKEN' });
  });

  // ⭐ 이 테스트가 "요구사항의 구멍"을 드러냅니다.
  //    학생들이 반드시 묻습니다: "취소한 것도 세나요?"
  it('취소된 예약이 있는 시간대는 다시 예약할 수 있다', () => {
    const r = canReserve({
      ...기본,
      slotReservations: [{ slotStartsAt: 미래, status: 'CANCELLED' }],
    });
    expect(r).toEqual({ ok: true });
  });

  it('하루 한도를 넘으면 거절한다', () => {
    const r = canReserve({
      ...기본,
      myReservationsToday: [
        { slotStartsAt: 미래, status: 'ACTIVE' },
        { slotStartsAt: 미래, status: 'ACTIVE' },
      ],
    });
    expect(r).toEqual({ ok: false, reason: 'DAILY_LIMIT' });
  });

  it('취소한 예약은 하루 한도에 세지 않는다', () => {
    const r = canReserve({
      ...기본,
      myReservationsToday: [
        { slotStartsAt: 미래, status: 'ACTIVE' },
        { slotStartsAt: 미래, status: 'CANCELLED' },
      ],
    });
    expect(r).toEqual({ ok: true });
  });
});

// TODO(7회차): 경쟁 상태 회귀 테스트를 여기에 추가합니다.
//   "동시에 두 건이 들어와도 하나만 성공한다"
