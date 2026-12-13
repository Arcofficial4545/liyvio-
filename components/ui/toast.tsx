"use client";

import { CheckCircle2 } from "lucide-react";
import { useSyncExternalStore } from "react";

type Toast = { id: number; message: string };
let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());

/** Show a short confirmation toast (bottom-centre, auto-dismiss). */
export function toast(message: string) {
  const id = nextId++;
  toasts = [...toasts.slice(-2), { id, message }];
  emit();
  window.setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    emit();
  }, 2600);
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function Toaster() {
  const list = useSyncExternalStore(subscribe, () => toasts, () => toasts);
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[var(--z-toast)] flex flex-col items-center gap-2 px-4"
    >
      {list.map((t) => (
        <div key={t.id} className="toast pointer-events-auto">
          <CheckCircle2 size={18} strokeWidth={1.75} className="text-positive" aria-hidden="true" />
          {t.message}
        </div>
      ))}
    </div>
  );
}
