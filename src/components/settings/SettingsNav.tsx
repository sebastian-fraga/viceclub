import { useTranslation } from "react-i18next";

import type { settingsConfig } from "@/config/settings";

type SettingsSection = (typeof settingsConfig)[number];

interface Props {
    sections: SettingsSection[];
    activeId: string;
    onSelect: (id: string) => void;
}

const isDestructiveSection = (section: SettingsSection) =>
    section.settings.length > 0 &&
    section.settings.every(
        (setting) => setting.type === "action" && setting.destructive,
    );

export default function SettingsNav({ sections, activeId, onSelect }: Props) {
    const { t } = useTranslation();

    const orderedSections = [
        ...sections.filter((section) => !isDestructiveSection(section)),
        ...sections.filter(isDestructiveSection),
    ];

    const firstDestructiveId = orderedSections.find(isDestructiveSection)?.id;

    return (
        <nav
            aria-label={t("settings.title")}
            className="flex flex-1 flex-col gap-1 max-mobile:flex-none max-mobile:flex-row max-mobile:overflow-x-auto max-mobile:pb-1 scroll-settings"
        >
            {orderedSections.map((section) => {
                const Icon = section.icon;
                const isActive = section.id === activeId;
                const isDestructive = isDestructiveSection(section);

                const tone = isDestructive
                    ? isActive
                        ? "bg-red-500/10 text-red-200"
                        : "text-red-300/70 hover:bg-red-500/10 hover:text-red-200"
                    : isActive
                      ? "bg-pink-400/10 text-pink-200"
                      : "text-gray-400 hover:bg-white/5 hover:text-white";

                const pin =
                    section.id === firstDestructiveId
                        ? "mt-auto max-mobile:mt-0 max-mobile:ml-auto"
                        : "";

                return (
                    <button
                        key={section.id}
                        type="button"
                        onClick={() => onSelect(section.id)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-sm whitespace-nowrap transition-colors cursor-pointer ${tone} ${pin}`}
                    >
                        {Icon && (
                            <Icon
                                size={18}
                                stroke={1.75}
                                className="shrink-0"
                            />
                        )}
                        <span>{t(section.name)}</span>
                    </button>
                );
            })}
        </nav>
    );
}
