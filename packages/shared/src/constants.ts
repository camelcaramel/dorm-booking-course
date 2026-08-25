/**
 * 프론트와 백엔드가 같이 씁니다.
 * 여기 값을 바꾸면 양쪽이 동시에 바뀝니다. ← TS 풀스택의 핵심
 */

/** 한 사람이 하루에 할 수 있는 예약 건수 */
export const MAX_RESERVATIONS_PER_DAY = 2;

/** 몇 일 뒤까지 예약할 수 있는가 */
export const BOOKING_WINDOW_DAYS = 7;

/** 슬롯 길이 (분) */
export const SLOT_MINUTES = 60;

export const FACILITY_KINDS = ['세탁기', '건조기', '헬스장', '연습실'] as const;
export type FacilityKind = (typeof FACILITY_KINDS)[number];
