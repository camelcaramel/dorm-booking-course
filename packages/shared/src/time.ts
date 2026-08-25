/** 두 날짜가 같은 날인지 (로컬 기준) */
export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** 그날의 00:00:00 */
export function startOfDay(d: Date): Date {
  const r = new Date(d);
  r.setHours(0, 0, 0, 0);
  return r;
}

/** "14:00" 형태로 */
export function formatSlot(d: Date): string {
  return `${String(d.getHours()).padStart(2, '0')}:00`;
}
