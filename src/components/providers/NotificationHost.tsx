import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

import Notification from "@/components/ui/Notification";
import {
    notify,
    takePendingNotification,
    useNotifications,
} from "@/utils/localNotification";

import "./NotificationHost.css";

export default function NotificationHost() {
    const { t } = useTranslation();
    const items = useNotifications();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const showPending = () => {
            const pending = takePendingNotification();
            if (!pending) return;

            notify(
                t(pending.key, {
                    value: pending.valueLabel
                        ? t(pending.valueLabel)
                        : undefined,
                }),
                { id: pending.id },
            );
        };

        showPending();

        document.addEventListener("astro:page-load", showPending);

        return () =>
            document.removeEventListener("astro:page-load", showPending);
    }, [t]);

    if (!mounted) return null;

    return createPortal(
        <div
            role="status"
            aria-live="polite"
            className="notification-host fixed z-20200 top-[calc(var(--banner-height)+var(--header-height)+20px)] max-mobile:top-[calc(var(--banner-height)+var(--header-height)+10px)] left-30 flex flex-col items-start gap-2 transition-[top] duration-500 ease-in-out pointer-events-none max-mobile:left-3 max-mobile:right-3"
        >
            <AnimatePresence initial={false}>
                {items.map((item) => (
                    <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.25 }}
                    >
                        <Notification message={item.message} />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>,
        document.body,
    );
}
