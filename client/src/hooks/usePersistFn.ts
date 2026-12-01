
import { useRef } from "react";

type Noop = (...args: any[]) => any;

/**
 * usePersistFn instead of useCallback to reduce cognitive load.
 * Keeps a stable function reference while always using the latest callback.
 */
export function usePersistFn<T extends Noop>(fn: T): T {
  const fnRef = useRef<{ currentFn: T }>({ currentFn: fn });

  fnRef.current.currentFn = fn;

  const persistFnRef = useRef<{ handler: T } | null>(null);

  if (persistFnRef.current === null) {
    const handler = function (this: unknown, ...args: Parameters<T>) {
      return fnRef.current.currentFn.apply(this, args);
    } as T;

    persistFnRef.current = { handler };
  }

  return persistFnRef.current.handler;
}
