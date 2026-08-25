# 기숙사 공용시설 예약

세탁기 · 건조기 · 헬스장 · 연습실을 시간대별로 예약하는 서비스.

방과후 수업 **"TypeScript로 풀스택 관통하기"** 실습 저장소입니다.
주 1회 3시간 × 10회.

---

## 처음이신가요? (1회차에 함께 합니다)

### 1. 이 저장소를 fork 합니다

오른쪽 위 **Fork** 버튼.

### 2. Codespaces 를 켭니다

fork한 **내 저장소**에서 초록색 `Code` 버튼 → `Codespaces` 탭 → `Create codespace`

2~3분 기다리면 브라우저에 VS Code가 뜹니다.
**설치할 것이 없습니다.** 노트북 사양도 상관없습니다.

### 3. 선생님 저장소를 연결합니다

```bash
git remote add upstream https://github.com/<선생님계정>/dorm-booking-course.git
git fetch upstream --tags
```

### 4. 실행합니다

```bash
pnpm dev
```

| 주소 | 무엇 |
|---|---|
| http://localhost:3000 | 웹 화면 |
| http://localhost:4000 | API 서버 |
| http://localhost:4000/api-docs | **API 문서 (자동 생성)** |

---

## 🆘 코드가 꼬였을 때

```bash
./scripts/sync.sh d03-02-fill1
```

선생님이 만들어둔 정답 시점으로 즉시 돌아갑니다.
**고치려고 하지 말고 그냥 돌리세요.** 그게 이 스크립트의 존재 이유입니다.

태그 목록을 보려면 인자 없이 실행합니다.

---

## 자주 쓰는 명령

```bash
pnpm dev            # 프론트 + 백엔드 동시 실행
pnpm test           # 테스트
pnpm typecheck      # 타입 검사 (CI가 이걸 봅니다)

pnpm db:studio      # DB를 눈으로 보기 ⭐
pnpm db:migrate     # 스키마 변경 반영
pnpm db:seed        # 초기 데이터 넣기

pnpm generate:api   # 백엔드 문서 → 프론트 타입 생성 ⭐ (5회차)
```

> `db:studio` 와 `generate:api` 는 이 수업의 핵심 명령입니다.

---

## 폴더 구조

```
apps/
  api/          NestJS 백엔드
    src/
      facilities/     시설 (3회차)
      reservations/   예약 (4·7회차)
        rules/          ⭐ 순수 함수 — TDD 대상
      auth/           인증 (6회차)
    prisma/       DB 스키마
  web/          Next.js 프론트
    src/
      generated/    ⭐ 백엔드에서 자동 생성됨 — 손으로 고치지 않습니다

packages/
  shared/       양쪽이 같이 쓰는 상수·타입 ⭐

docs/           설계 문서도 git에 커밋합니다
  01-erd.dbml     dbdiagram.io 원본
  adr/            "왜 이렇게 했는지" 기록
  stuck-log.md    ⭐ 막힘 로그 — 매 회차 3줄

scripts/
  sync.sh         코드 꼬였을 때
  race-test.sh    🔥 7회차 동시성 실험
```

---

## 테스트 계정

```
student1@school.kr / test1234
student2@school.kr / test1234    ← 6회차 시연에 두 개 다 씁니다
admin@school.kr    / test1234
```

---

## 규칙

커밋 메시지, 브랜치, PR, 막혔을 때 하는 일 → **[CONTRIBUTING.md](./CONTRIBUTING.md)**

---

## 기술 스택

| 계층 | 기술 |
|---|---|
| 프론트 | Next.js 15 (App Router), TanStack Query, Tailwind |
| 백엔드 | NestJS, Prisma, class-validator, Swagger |
| DB | PostgreSQL (로컬: Docker / 배포: Neon) |
| 테스트 | Jest |
| 배포 | Render (API) + Vercel (Web) |
| CI/CD | GitHub Actions |
