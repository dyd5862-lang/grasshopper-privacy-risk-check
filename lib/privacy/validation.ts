export const fileLimit = 4 * 1024 * 1024;

export function invalid(): never {
  throw new Error("점검 파일의 종류, 버전 또는 입력 형식을 확인하세요. 현재 입력은 유지됩니다.");
}

export function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) invalid();
  return value as Record<string, unknown>;
}

export function readJson(raw: string, limit = fileLimit): Record<string, unknown> {
  if (raw.length > limit || new Blob([raw]).size > limit) invalid();
  return record(JSON.parse(raw, (key, value) => {
    if (key === "__proto__" || key === "constructor" || key === "prototype") invalid();
    return value;
  }));
}

export function stringValue(value: unknown, limit = 200) {
  if (typeof value !== "string" || value.length > limit) invalid();
  return value;
}

export function choice<const T extends string>(value: unknown, values: readonly T[]): T {
  if (typeof value !== "string" || !values.includes(value as T)) invalid();
  return value as T;
}

export function dateValue(value: unknown) {
  const date = stringValue(value, 10);
  if (!date) return date;
  const time = new Date(date + "T12:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(time.getTime()) || time.toISOString().slice(0, 10) !== date) invalid();
  return date;
}
