import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

import { ResetProgressContent } from "@/components/settings/ResetProgressContent";
import SettingsNav from "@/components/settings/SettingsNav";
import SettingsSections from "@/components/settings/SettingsSections";
import { useSettingsModal } from "@/components/settings/hooks/useSettingsModal";

import CloseButton from "@/components/ui/CloseButton";

import { IconChevronLeft } from "@tabler/icons-react";

import { settingsConfig } from "@/config/settings";

import useSettings from "@/hooks/useSettings";

import { useIsMobile } from "@/hooks/useIsMobile";
import { useScrollLock } from "@/hooks/useScrollLock";
import { notify } from "@/utils/localNotification";

import useSettingsNotifications from "@/components/settings/hooks/useSettingsNotifications";
import "./settings.css";

interface Props {
    open: boolean;
    onClose: () => void;
}

export default function SettingsModal({ open, onClose }: Props) {
    const {
        t,
        currentStep,
        setCurrentStep,
        resetTarget,
        fileInputRef,
        actionStatus,
        setActionStatus,
        handleAction,
        handleFileSelected,
        handleClose,
    } = useSettingsModal({ onClose });

    const isMobile = useIsMobile();
    const { settings, setSetting } = useSettings();

    const [isChangingLanguage, setIsChangingLanguage] = useState(false);
    const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

    const visibleSections = useMemo(
        () =>
            settingsConfig.filter(
                (section) =>
                    !(import.meta.env.PROD && section.hideOnProduction),
            ),
        [],
    );

    const activeSection =
        visibleSections.find((section) => section.id === activeSectionId) ??
        visibleSections[0];

    const { handleSetSetting } = useSettingsNotifications({
        settings,
        setSetting,
        onLanguageChange: () => {
            setIsChangingLanguage(true);
            handleClose();
        },
    });

    const handleResetSuccess = (count: number) => {
        const key = `settings.resetProgress.notifications.${resetTarget}.${
            count === 1 ? "singular" : "plural"
        }`;

        notify(t(key));
        handleClose();
    };

    useScrollLock(open || isChangingLanguage, { touchAction: true });

    useEffect(() => {
        const handlePageLoad = () => {
            onClose();
            setCurrentStep("main");
            setActionStatus(null);
            setIsChangingLanguage(false);
        };

        document.addEventListener("astro:page-load", handlePageLoad);

        return () =>
            document.removeEventListener("astro:page-load", handlePageLoad);
    }, [onClose, setCurrentStep, setActionStatus]);

    if (typeof document === "undefined") return null;

    return createPortal(
        <>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-20000 flex items-center justify-center bg-black/55"
                        onClick={handleClose}
                        data-lenis-prevent
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            onClick={(e) => e.stopPropagation()}
                            id="settings-modal"
                            className="relative w-[90%] max-mobile:w-[94%] max-w-4xl h-150 max-h-[90dvh] rounded-2xl bg-[#15151F] text-white shadow-2xl shadow-black/60 flex flex-col overflow-hidden"
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="application/json"
                                className="hidden"
                                onChange={handleFileSelected}
                            />

                            <CloseButton
                                onClick={handleClose}
                                className="absolute right-6 top-4 z-10"
                            />

                            <div
                                className="flex-1 min-h-0 w-full flex flex-col"
                                data-lenis-prevent
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    {currentStep === "main" ? (
                                        <motion.div
                                            key="step-main"
                                            className="flex flex-1 min-h-0 max-mobile:flex-col"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            <aside className="w-56 shrink-0 flex flex-col gap-5 bg-black/20 p-4 pt-6 max-mobile:w-full max-mobile:gap-3 max-mobile:p-3 max-mobile:pt-4 max-mobile:pr-14">
                                                <h2 className="px-2 text-2xl max-mobile:text-xl leading-tight font-body-condensed">
                                                    {t("settings.title")}
                                                </h2>

                                                <SettingsNav
                                                    sections={visibleSections}
                                                    activeId={
                                                        activeSection?.id ?? ""
                                                    }
                                                    onSelect={
                                                        setActiveSectionId
                                                    }
                                                />
                                            </aside>

                                            <div
                                                key={activeSection?.id}
                                                className="flex-1 min-w-0 min-h-0 px-6 pt-6 pb-6 max-mobile:px-3 max-mobile:pt-3 max-mobile:pb-4 overflow-y-auto overflow-x-hidden scroll-settings scroll-settings-mask"
                                            >
                                                {activeSection && (
                                                    <SettingsSections
                                                        section={activeSection}
                                                        settings={settings}
                                                        setSetting={
                                                            handleSetSetting
                                                        }
                                                        isMobile={isMobile}
                                                        actionStatus={
                                                            actionStatus
                                                        }
                                                        handleAction={
                                                            handleAction
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="step-reset"
                                            className="flex flex-1 min-h-0 flex-col"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            <div className="flex items-center gap-3 pl-6 pr-12 pt-6 max-mobile:pl-4 max-mobile:pt-4 shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setCurrentStep("main")
                                                    }
                                                    className="p-1 -ml-1 text-slate-400 hover:text-white transition cursor-pointer"
                                                    aria-label={t(
                                                        "common.buttons.goBack",
                                                    )}
                                                >
                                                    <IconChevronLeft
                                                        size={22}
                                                    />
                                                </button>
                                                <h2 className="text-2xl max-mobile:text-xl leading-tight font-body-condensed">
                                                    {t(
                                                        "settings.resetProgress.name",
                                                    )}
                                                </h2>
                                            </div>

                                            <div className="flex-1 min-h-0 w-full px-6 pb-6 max-mobile:px-3 max-mobile:pb-4 overflow-hidden">
                                                <div className="w-full h-full flex flex-col">
                                                    <ResetProgressContent
                                                        target={resetTarget}
                                                        onCancel={() =>
                                                            setCurrentStep(
                                                                "main",
                                                            )
                                                        }
                                                        onSuccess={
                                                            handleResetSuccess
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {isChangingLanguage && (
                <div
                    className="fixed inset-0 z-20001 cursor-wait"
                    aria-hidden="true"
                />
            )}
        </>,
        document.body,
    );
}
