import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";

export interface NotificationItem {
    id: string;
    message: ReactNode;
}

interface NotifyOptions {
    id?: string;
    duration?: number;
}

const DEFAULT_DURATION = 3500;
const MAX_VISIBLE = 3;
const EMPTY: NotificationItem[] = [];

let items: NotificationItem[] = [];
let counter = 0;

const listeners = new Set<() => void>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();

const emit = () => listeners.forEach((listener) => listener());

const clearTimer = (id: string) => {
    clearTimeout(timers.get(id));
    timers.delete(id);
};

export function dismissNotification(id: string) {
    clearTimer(id);
    items = items.filter((item) => item.id !== id);
    emit();
}

export function notify(message: ReactNode, options: NotifyOptions = {}) {
    const id = options.id ?? `notification-${++counter}`;
    const duration = options.duration ?? DEFAULT_DURATION;
    const item: NotificationItem = { id, message };

    clearTimer(id);

    const next = items.some((current) => current.id === id)
        ? items.map((current) => (current.id === id ? item : current))
        : [...items, item];

    const dropped = next.slice(0, Math.max(0, next.length - MAX_VISIBLE));
    dropped.forEach((old) => clearTimer(old.id));
    items = next.slice(dropped.length);

    timers.set(
        id,
        setTimeout(() => dismissNotification(id), duration),
    );
    emit();
}

const subscribe = (listener: () => void) => {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
};

export function useNotifications() {
    return useSyncExternalStore(
        subscribe,
        () => items,
        () => EMPTY,
    );
}

const PENDING_KEY = "pending-notification";
const PENDING_MAX_AGE = 10_000;

export interface PendingNotification {
    key: string;
    valueLabel?: string;
    id?: string;
}

export function notifyAfterReload(pending: PendingNotification) {
    try {
        sessionStorage.setItem(
            PENDING_KEY,
            JSON.stringify({ ...pending, at: Date.now() }),
        );
    } catch {
        // the notification will be skipped if storage access is denied
    }
}

export function takePendingNotification(): PendingNotification | null {
    try {
        const raw = sessionStorage.getItem(PENDING_KEY);
        if (!raw) return null;

        sessionStorage.removeItem(PENDING_KEY);

        const { at, ...pending } = JSON.parse(raw);

        return Date.now() - at <= PENDING_MAX_AGE ? pending : null;
    } catch {
        return null;
    }
}
