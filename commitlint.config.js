/**
 * 커밋 메시지 규칙을 "말로 설명"하지 않고 "강제"합니다.
 * 규칙을 어기면 커밋 자체가 거부됩니다.
 * 1회차에 학생들이 한 번 당하면 그다음부터 알아서 지킵니다.
 *
 * 형식:  <type>(<scope>): <설명>
 * 예시:  feat(reservation): 세탁기 예약 생성 API 추가
 *        fix(auth): 만료된 토큰 요청 시 500 대신 401 반환
 */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // 새 기능
        'fix',      // 버그 수정
        'refactor', // 동작은 그대로, 구조만 개선
        'test',     // 테스트 추가/수정
        'docs',     // 문서 (ERD, API 명세, ADR 포함)
        'chore',    // 빌드/설정/의존성
        'style',    // 포맷팅 (동작 변화 없음)
      ],
    ],
    'subject-min-length': [2, 'always', 5],
    'subject-case': [0], // 한글 허용
  },
};
