/**
 * 생성된 API 클라이언트가 실제 요청을 보낼 때 쓰는 함수입니다.
 *
 * 학생들에게 꼭 열어서 보여주세요.
 * "생성된 코드가 마법이 아니라 그냥 fetch"라는 걸 알아야 합니다.
 */
const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export const apiClient = async <T>(config: {
  url: string;
  method: string;
  data?: unknown;
  params?: Record<string, unknown>;
}): Promise<T> => {
  const qs = config.params
    ? '?' + new URLSearchParams(config.params as Record<string, string>)
    : '';

  const res = await fetch(`${BASE}${config.url}${qs}`, {
    method: config.method.toUpperCase(),
    headers: { 'Content-Type': 'application/json' },
    // 6회차: HttpOnly 쿠키를 주고받으려면 이게 있어야 합니다
    credentials: 'include',
    body: config.data ? JSON.stringify(config.data) : undefined,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message ?? `HTTP ${res.status}`);
  }

  return res.json();
};
