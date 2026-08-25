# ─────────────────────────────────────────────────────────
#  8회차에서 만듭니다.
#  멀티스테이지: 빌드용 이미지와 실행용 이미지를 분리합니다.
#  → 최종 이미지에 소스코드와 빌드 도구가 안 들어갑니다.
#
#  이 파일 하나만 잘 써두면 Render 에도, Cloud Run 에도,
#  회사 쿠버네티스에도 똑같이 올라갑니다. 그게 핵심입니다.
# ─────────────────────────────────────────────────────────

# ── 1단계: 빌드 ──
FROM node:22-alpine AS builder
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@9 --activate

COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/api/package.json ./apps/api/
COPY packages/shared/package.json ./packages/shared/
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm --filter api prisma generate
RUN pnpm --filter api build
RUN pnpm --filter api deploy --prod /output

# ── 2단계: 실행 ──
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production

# root 로 실행하지 않습니다 (보안 기본)
RUN addgroup -S app && adduser -S app -G app

COPY --from=builder --chown=app:app /output/node_modules ./node_modules
COPY --from=builder --chown=app:app /output/dist ./dist
COPY --from=builder --chown=app:app /app/apps/api/prisma ./prisma

USER app
EXPOSE 4000

CMD ["node", "dist/main"]
