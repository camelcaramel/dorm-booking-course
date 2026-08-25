/**
 * ─────────────────────────────────────────────────────────
 *  4회차 TDD 대상.
 *
 *  이 함수는 DB도 모르고 HTTP도 모릅니다.
 *  그래서 1초 만에 테스트가 돌아갑니다.
 *  ← 3회차에서 "서비스는 HTTP를 모른다"고 한 이유가 여기 있습니다.
 * ─────────────────────────────────────────────────────────
 */
import { MAX_RESERVATIONS_PER_DAY } from 'shared';

export type ReservationLike = {
  slotStartsAt: Date;
  status: 'ACTIVE' | 'CANCELLED';
};

export type CanReserveInput = {
  now: Date;
  requestedStartsAt: Date;
  /** 같은 시간대의 기존 예약 (다른 사람 것 포함) */
  slotReservations: ReservationLike[];
  /** 이 사용자의 같은 날 예약 */
  myReservationsToday: ReservationLike[];
};

export type CanReserveResult =
  | { ok: true }
  | { ok: false; reason: 'PAST_SLOT' | 'SLOT_TAKEN' | 'DAILY_LIMIT' };

export function canReserve(input: CanReserveInput): CanReserveResult {
  // TODO(4회차 빈칸②, 10분): 아래 3가지를 검증하세요
  //
  //   1) 과거 시간대인가?              → { ok: false, reason: 'PAST_SLOT' }
  //   2) 이미 예약된 시간대인가?        → { ok: false, reason: 'SLOT_TAKEN' }
  //   3) 오늘 예약이 한도를 넘었는가?    → { ok: false, reason: 'DAILY_LIMIT' }
  //
  //   힌트1: 취소된 예약(status === 'CANCELLED')은 세지 않습니다.
  //          ← 이게 오늘 수업의 핵심 질문입니다.
  //   힌트2: 한도 숫자는 shared 패키지의 MAX_RESERVATIONS_PER_DAY 를 쓰세요.

  throw new Error('구현하세요');
}
