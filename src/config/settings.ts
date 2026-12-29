import {
    IconAccessible,
    IconAdjustmentsHorizontal,
    IconArrowMoveDown,
    IconBrowserPlus,
    IconCalendar,
    IconClock,
    IconConfetti,
    IconDeviceGamepad,
    IconDeviceGamepad2,
    IconDownload,
    IconGauge,
    IconHome,
    IconLanguage,
    IconList,
    IconPointerFilled,
    IconRefreshAlert,
    IconRotate,
    IconSparkle2,
    IconTerminal2,
    IconTimezone,
    IconUpload,
    IconVolume,
} from "@tabler/icons-react";

import type { ActionSetting, SettingsSection } from "@/types/settings";
import { defaultLanguage, languageOptions } from "./languages";
import { getPlatformOptions, platformFamilyOptions } from "./platforms";
import { defaultUtcOffset, utcOffsetOptions } from "./utcOffsets";

export const settingsConfig: SettingsSection[] = [
    {
        id: "general",
        name: "settings.sections.general.title",
        icon: IconAdjustmentsHorizontal,
        settings: [
            {
                id: "language",
                name: "settings.sections.general.items.1.name",
                type: "select",
                defaultValue: defaultLanguage,
                icon: IconLanguage,
                options: languageOptions,
            },
            {
                id: "sounds",
                name: "settings.sections.general.items.2.name",
                description: "settings.sections.general.items.2.description",
                type: "toggle",
                defaultValue: false,
                icon: IconVolume,
            },
            {
                id: "custom-cursors",
                name: "settings.sections.general.items.3.name",
                type: "toggle",
                defaultValue: false,
                icon: IconPointerFilled,
                hideOnMobile: true,
            },
            {
                id: "enable-cursor-glow",
                name: "settings.sections.general.items.4.name",
                type: "toggle",
                defaultValue: true,
                icon: IconSparkle2,
                hideOnMobile: true,
            },
            {
                id: "reduced-animations",
                name: "settings.sections.general.items.5.name",
                type: "toggle",
                defaultValue: false,
                icon: IconAccessible,
            },
            {
                id: "export-localstorage",
                name: "settings.sections.general.items.6.name",
                type: "action",
                icon: IconDownload,
                actionLabel: "common.buttons.export",
                actionIcon: IconDownload,
            } satisfies ActionSetting,
            {
                id: "import-localstorage",
                name: "settings.sections.general.items.7.name",
                description: "settings.sections.general.items.7.description",
                type: "action",
                icon: IconUpload,
                actionLabel: "common.buttons.import",
                actionIcon: IconUpload,
            } satisfies ActionSetting,
        ],
    },
    {
        id: "home",
        name: "sidebar.home",
        icon: IconHome,
        settings: [
            {
                id: "platform-family",
                name: "settings.sections.home.items.1.name",
                description: "settings.sections.home.items.1.description",
                type: "select",
                defaultValue: "default",
                icon: IconDeviceGamepad,
                options: platformFamilyOptions,
            },
            {
                id: "platform",
                name: "settings.sections.home.items.2.name",
                type: "select",
                defaultValue: "default",
                icon: IconDeviceGamepad2,
                options: getPlatformOptions("playstation"),
            },
        ],
    },
    {
        id: "checklist",
        name: "sidebar.sections.checklist",
        icon: IconList,
        settings: [
            {
                id: "checklist-confetti",
                name: "settings.sections.checklist.items.1.name",
                type: "toggle",
                defaultValue: true,
                icon: IconConfetti,
            },
            {
                id: "completed-at-bottom",
                name: "settings.sections.checklist.items.2.name",
                description: "settings.sections.checklist.items.2.description",
                type: "toggle",
                defaultValue: false,
                icon: IconArrowMoveDown,
            },
        ],
    },
    {
        id: "progress",
        name: "settings.resetProgress.name",
        icon: IconRotate,
        settings: [
            {
                id: "reset-checklist",
                name: "sidebar.sections.checklist",
                type: "action",
                icon: IconRefreshAlert,
                destructive: true,
            } satisfies ActionSetting,
            {
                id: "reset-map",
                name: "sidebar.sections.map",
                type: "action",
                icon: IconRefreshAlert,
                destructive: true,
            } satisfies ActionSetting,
        ],
    },
    {
        id: "timeline",
        name: "sidebar.sections.timeline",
        icon: IconClock,
        settings: [
            {
                id: "timezone",
                name: "settings.sections.timeline.items.1.name",
                type: "select",
                icon: IconTimezone,
                defaultValue: defaultUtcOffset,
                options: utcOffsetOptions,
            },
            {
                id: "dateformat",
                name: "settings.sections.timeline.items.2.name",
                type: "select",
                icon: IconCalendar,
                defaultValue: "DD/MM/YYYY",
                options: [
                    {
                        label: "settings.sections.timeline.items.2.option1",
                        value: "DD/MM/YYYY",
                    },
                    {
                        label: "settings.sections.timeline.items.2.option2",
                        value: "MM/DD/YYYY",
                    },
                ],
            },
            {
                id: "timeformat",
                name: "settings.sections.timeline.items.3.name",
                type: "select",
                icon: IconClock,
                defaultValue: "24h",
                options: [
                    {
                        label: "settings.sections.timeline.items.3.option1",
                        value: "24h",
                    },
                    {
                        label: "settings.sections.timeline.items.3.option2",
                        value: "12h",
                    },
                ],
            },
        ],
    },
    {
        id: "dev",
        name: "settings.sections.dev.title",
        hideOnProduction: true,
        icon: IconTerminal2,
        settings: [
            {
                id: "open-page-production",
                name: "settings.sections.dev.openPageProduction",
                type: "action",
                icon: IconBrowserPlus,
            } satisfies ActionSetting,
            {
                id: "open-page-performance",
                name: "settings.sections.dev.openPagePerformance",
                type: "action",
                icon: IconGauge,
            } satisfies ActionSetting,
        ],
    },
];
