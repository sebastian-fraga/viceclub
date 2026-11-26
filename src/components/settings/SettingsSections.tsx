import { useTranslation } from "react-i18next";
import { getPlatformOptions, type PlatformFamily } from "@/config/platforms";
import type { settingsConfig } from "@/config/settings";
import SettingItem, { type SettingStatusMessage } from "./SettingItem";

type SettingsSection = (typeof settingsConfig)[number];

interface SettingsSectionsProps {
    section: SettingsSection;
    settings: Record<string, string | boolean>;
    setSetting: (id: string, value: string | boolean) => void;
    isMobile: boolean | null;
    actionStatus: ({ id: string } & SettingStatusMessage) | null;
    handleAction: (id: string) => void;
}

export default function SettingsSections({
    section,
    settings,
    setSetting,
    isMobile,
    actionStatus,
    handleAction,
}: SettingsSectionsProps) {
    const { t } = useTranslation();

    return (
        <section className="flex flex-col px-2 max-mobile:px-0">
            <h3 className="text-xl max-mobile:text-lg leading-tight font-body-condensed pl-1 mb-3">
                {t(section.name)}
            </h3>

            <article className="flex flex-col gap-1">
                {section.settings
                    .filter((setting) => !(isMobile && setting.hideOnMobile))
                    .map((setting) => {
                        const platformFamily = settings["platform-family"] as
                            | PlatformFamily
                            | "default";

                        const options =
                            setting.id === "platform"
                                ? getPlatformOptions(platformFamily)
                                : undefined;

                        const statusMessage =
                            actionStatus?.id === setting.id
                                ? {
                                      text: actionStatus.text,
                                      variant: actionStatus.variant,
                                  }
                                : undefined;

                        return (
                            <SettingItem
                                key={setting.id}
                                setting={setting}
                                value={settings[setting.id]}
                                onChange={(value) =>
                                    setSetting(setting.id, value)
                                }
                                onAction={handleAction}
                                options={options}
                                disabled={
                                    setting.id === "platform" &&
                                    platformFamily === "default"
                                }
                                statusMessage={statusMessage}
                            />
                        );
                    })}
            </article>
        </section>
    );
}
