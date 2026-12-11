export const wait = (ms = 900) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function mockRequest<T>(value: T, ms = 900): Promise<T> {
  await wait(ms);
  return value;
}

export function browserStorage(
  kind: "local" | "session" = "local",
): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return kind === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = browserStorage()?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(key: string, value: T): void {
  try {
    browserStorage()?.setItem(key, JSON.stringify(value));
  } catch {
    // Demo state is optional when browser storage is unavailable.
  }
}
