/**
 * ─────────────────────────────────────────────────────────
 *  5회차 하이라이트의 장치.
 *
 *  백엔드의 Swagger 문서를 읽어서 프론트에서 쓸
 *  "완전히 타입 안전한 API 클라이언트"를 자동 생성합니다.
 *
 *    pnpm generate:api
 *
 *  백엔드 DTO에서 필드명을 바꾸고 이 명령을 다시 돌리면
 *  프론트 코드 여러 곳에 빨간 줄이 동시에 뜹니다.
 *  ← 그 장면이 이 수업 전체의 하이라이트입니다.
 * ─────────────────────────────────────────────────────────
 */
import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: 'http://localhost:4000/api-docs-json',
    output: {
      target: './src/generated/api.ts',
      client: 'react-query',
      override: {
        mutator: { path: './src/lib/api-client.ts', name: 'apiClient' },
      },
    },
  },
});
