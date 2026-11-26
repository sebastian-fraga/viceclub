import { useTranslation } from "react-i18next";

import { getPlatformOptions, type PlatformFamily } from "@/config/platforms";
import { settingsConfig } from "@/config/settings";

import useSettings from "@/hooks/useSettings";

import {
    notify,
    notifyAfterReload,
    type PendingNotification,
} from "@/utils/localNotification";

interface Props {
    settings: ReturnType<typeof useSettings>["settings"];
    setSetting: ReturnType<typeof useSettings>["setSetting"];
    onLanguageChange: () => void;
}

export default function useSettingNotifications({
    settings,
    setSetting,
    onLanguageChange,
}: Props) {
    const { t, i18n } = useTranslation();

    const getSettingNotification = (
        id: string,
        value: string | boolean,
        previousValue?: string | boolean,
    ): PendingNotification | null => {
        const setting = settingsConfig
            .flatMap((section) => section.settings)
            .find((item) => item.id === id);

        if (!setting || !setting.name.endsWith(".name")) return null;

        const base = `${setting.name.slice(0, -".name".length)}.notifications`;

        let candidates: string[];
        let valueLabel: string | undefined;

        if (setting.type === "toggle") {
            candidates = [value ? "active" : "inactive"];
        } else if (setting.type === "select") {
            const options =
                id === "platform"
                    ? getPlatformOptions(
                          settings["platform-family"] as
                              | PlatformFamily
                              | "default",
                      )
                    : setting.options;

            valueLabel =
                value === "default"
                    ? undefined
                    : (options.find((option) => option.value === value)
                          ?.label ?? String(value));

            candidates =
                value === "default" && previousValue !== "default"
                    ? ["default", "changed"]
                    : ["changed"];
        } else {
            return null;
        }

        const suffix = candidates.find((candidate) =>
            i18n.exists(`${base}.${candidate}`),
        );

        return suffix
            ? {
                  key: `${base}.${suffix}`,
                  valueLabel,
                  id: `setting-${id}`,
              }
            : null;
    };

    const handleSetSetting: typeof setSetting = (...args) => {
        const [key, value] = args;
        const previousValue = settings[key];

        if (value === previousValue) return;

        const notification = getSettingNotification(key, value, previousValue);

        if (key === "language") {
            if (notification) {
                notifyAfterReload(notification);
            }

            setSetting(...args);
            onLanguageChange();
            return;
        }

        setSetting(...args);

        if (!notification) return;

        const template = i18n.getResource(
            i18n.resolvedLanguage ?? i18n.language,
            "translation",
            notification.key,
        ) as string | undefined;

        if (!template) return;

        const translatedValue = notification.valueLabel
            ? t(notification.valueLabel)
            : "";

        const [before, after] = template.split("{{value}}");

        notify(
            <>
                {before}
                {notification.valueLabel && (
                    <b className="font-black">{translatedValue}</b>
                )}
                {after}
            </>,
            { id: notification.id },
        );
    };

    return { handleSetSetting };
}
