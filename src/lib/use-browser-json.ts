import { useEffect, useState } from "react";
import { readJson } from "@/lib/api";

export function useBrowserJson<T>(key: string, fallback: T) {
  const [value, setValue] = useState(fallback);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setValue(readJson<T>(key, fallback));
    setReady(true);
  }, [key]);

  return [value, setValue, ready] as const;
}
