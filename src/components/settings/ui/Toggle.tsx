import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import type { Setting } from "@/types/settings";

interface Props {
    setting: Setting;
    value: boolean;
    onChange: (value: boolean) => void;
}

export default function Toggle({ setting, value, onChange }: Props) {
    const { t } = useTranslation();

    return (
        <button
            type="button"
            role="switch"
            aria-checked={value}
            aria-label={t(setting.name)}
            onClick={() => onChange(!value)}
            className={`relative inline-flex items-center w-12 h-6 p-0 rounded-full shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black border cursor-pointer after:content-[''] after:absolute after:-inset-2 ${
                value
                    ? "bg-(--toggle-bg) border-transparent"
                    : "bg-white/10 border-white/20"
            }`}
        >
            <motion.span
                initial={false}
                animate={{ x: value ? 26 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="block w-4.5 h-4.5 shrink-0 bg-white border border-black rounded-full shadow-sm"
            />
        </button>
    );
}
