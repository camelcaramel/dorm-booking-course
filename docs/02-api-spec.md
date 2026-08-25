# API 명세

> ⚠️ **이 문서는 참고용 초안입니다.**
>
> 진짜 명세는 코드에서 자동 생성됩니다 → http://localhost:4000/api-docs
>
> 3회차에 `@ApiProperty` 데코레이터를 붙이면 저절로 만들어집니다.
> **손으로 쓴 API 문서는 3주 뒤 반드시 거짓말이 됩니다.**

## 인증 (6회차)

| 메서드 | 경로 | 설명 |
|---|---|---|
| POST | `/auth/signup` | 회원가입 |
| POST | `/auth/login` | 로그인 → HttpOnly 쿠키 발급 |
| POST | `/auth/logout` | 로그아웃 |
| GET | `/auth/me` | 내 정보 |

## 시설 (3회차)

| 메서드 | 경로 | 설명 | 권한 |
|---|---|---|---|
| GET | `/facilities` | 시설 목록 | 누구나 |
| GET | `/facilities/:id` | 시설 상세 | 누구나 |
| GET | `/facilities/:id/slots` | 시간대별 현황 | 누구나 |
| POST | `/facilities` | 시설 등록 | 관리자 |
| PATCH | `/facilities/:id` | 시설 수정 | 관리자 |

## 예약 (4·7회차)

| 메서드 | 경로 | 설명 | 권한 |
|---|---|---|---|
| POST | `/reservations` | 예약 생성 | 로그인 |
| GET | `/reservations/me` | 내 예약 목록 | 로그인 |
| DELETE | `/reservations/:id` | 예약 취소 | **본인만** ⚠️ |

> ⚠️ `DELETE /reservations/:id` 의 "본인만"이 6회차 의도된 버그 지점입니다.
> 로그인만 확인하고 소유자를 확인하지 않으면 남의 예약이 지워집니다.

## 에러 응답 형태 (3회차 블록3)

```json
{
  "statusCode": 409,
  "message": "이미 예약된 시간대입니다",
  "error": "SLOT_TAKEN",
  "requestId": "req_abc123"
}
```

`requestId` 는 9회차에 로그 추적용으로 추가합니다.

| 코드 | 언제 |
|---|---|
| 400 | 입력값이 잘못됨 (네 잘못) |
| 401 | 로그인 안 됨 |
| 403 | 로그인은 했는데 권한이 없음 |
| 404 | 없는 리소스 |
| 409 | 충돌 (중복 예약) ← 7회차 |
| 500 | 서버 잘못 (내 잘못) |
