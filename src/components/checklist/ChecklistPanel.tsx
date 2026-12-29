import Title from "@/components/ui/Title";
import type { GameId } from "@/config/games";
import { games } from "@/data/games";
import useSettings from "@/hooks/useSettings";
import useT from "@/hooks/useT";
import { IconCheck, IconConfetti } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
    useChecklistProgress,
    type ChecklistProgress,
} from "../../hooks/useChecklistProgress";
import { useChecklistState } from "../../hooks/useChecklistState";
import type { ChecklistSectionData } from "../../types/checklist";
import { launchConfetti } from "../../utils/confetti";
import { ChecklistSection } from "./ChecklistSection";
import { ProgressBar } from "./ProgressBar";

const SETTLE_MS = 50;

interface ChecklistPanelProps {
    game: GameId;
    variantId: string;
    tabId: string;
    sections: ChecklistSectionData[];
    onProgressChange?: (progress: ChecklistProgress, tabId: string) => void;
}

export function ChecklistPanel({
    game,
    variantId,
    tabId,
    sections,
    onProgressChange,
}: ChecklistPanelProps) {
    const t = useT();

    const gameData = games[game];

    const activeVariant = gameData.variants?.find(
        (variant) => variant.id.toLowerCase() === tabId.toLowerCase(),
    );

    const { checked, toggleItem, toggleMany, loaded } = useChecklistState(
        game,
        tabId,
    );
    const progress = useChecklistProgress(sections, checked);

    const items = sections.flatMap((section) => section.items);
    const total = items.length;
    const done = items.filter((item) => checked[item.id]).length;

    const [hideCompleted, setHideCompleted] = useState(false);
    const mountedRef = useRef(false);
    const { settings, loaded: settingsLoaded } = useSettings();
    const completedAtBottom = settings["completed-at-bottom"] === true;
    const confettiEnabled = settings["checklist-confetti"] !== false;

    const isComplete = (section: ChecklistSectionData) =>
        section.items.length > 0 &&
        section.items.every((item) => checked[item.id]);

    // Hasta tener progreso y ajustes guardados no se conoce el orden real
    const ready = loaded && settingsLoaded;

    // Una categoría recién completada espera antes de moverse u ocultarse,
    // para que se llegue a ver pintada
    const completedKey = sections
        .filter(isComplete)
        .map((section) => section.id)
        .join("|");
    const [settledKey, setSettledKey] = useState<string | null>(null);

    useEffect(() => {
        if (!ready) return;
        const timeout = window.setTimeout(
            () => setSettledKey(completedKey),
            settledKey === null ? 0 : SETTLE_MS,
        );
        return () => window.clearTimeout(timeout);
    }, [completedKey, ready]);

    const settledIds = new Set(settledKey?.split("|"));
    // Al desmarcar vuelve al instante; solo la salida se demora
    const isSettled = (section: ChecklistSectionData) =>
        isComplete(section) && settledIds.has(section.id);

    const visibleSections = hideCompleted
        ? sections.filter((section) => !isSettled(section))
        : sections;

    const listReady = ready && settledKey !== null;

    const pendingSections = completedAtBottom
        ? visibleSections.filter((section) => !isSettled(section))
        : visibleSections;
    // Sin filtrar por hideCompleted: el grupo entero se oculta como un bloque
    const completedSections = completedAtBottom
        ? sections.filter(isSettled)
        : [];
    const showCompletedGroup = !hideCompleted && completedSections.length > 0;

    useEffect(() => {
        mountedRef.current = listReady;
    }, [listReady]);

    const prevPctRef = useRef<number | null>(null);
    const initializedRef = useRef(false);
    const prevTabIdRef = useRef(tabId);

    useEffect(() => {
        onProgressChange?.(progress, tabId);

        if (prevTabIdRef.current !== tabId) {
            prevTabIdRef.current = tabId;
            initializedRef.current = false;
        }

        if (!loaded) return;

        if (!initializedRef.current) {
            initializedRef.current = true;
            prevPctRef.current = progress.pct;
            return;
        }

        if (
            confettiEnabled &&
            progress.pct === 100 &&
            prevPctRef.current !== 100
        ) {
            launchConfetti();
        }
        prevPctRef.current = progress.pct;
    }, [progress, tabId, onProgressChange, loaded, confettiEnabled]);

    const renderSection = (section: ChecklistSectionData, index: number) => (
        <motion.div
            key={section.id}
            initial={
                mountedRef.current
                    ? {
                          height: 0,
                          opacity: 0,
                          overflow: "hidden",
                      }
                    : { opacity: 0, y: 16 }
            }
            animate={{
                height: "auto",
                opacity: 1,
                y: 0,
                transitionEnd: { overflow: "visible" },
            }}
            exit={{
                height: 0,
                opacity: 0,
                overflow: "hidden",
                transition: { duration: 0.3, delay: 0.15 },
            }}
            transition={{
                duration: 0.35,
                delay: mountedRef.current ? 0 : index * 0.04,
                ease: "easeOut",
            }}
        >
            <div className="pb-4 max-mobile:pb-2">
                <ChecklistSection
                    section={section}
                    game={game}
                    variantId={variantId}
                    checked={checked}
                    onToggleItem={toggleItem}
                    onToggleAll={toggleMany}
                    hideCompleted={hideCompleted}
                />
            </div>
        </motion.div>
    );

    return (
        <div className="flex flex-col gap-6">
            <motion.div
                className="max-w-fit"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
            >
                <Title
                    label={t("checklist.title", {
                        fullName: activeVariant?.label ?? gameData.title,
                    })}
                />
            </motion.div>

            {/* Hijo directo del contenedor para que sticky dure toda la lista */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
                className="sticky top-[calc(var(--banner-height)+var(--header-height)+10px)] transition-[top] duration-700 z-20 flex flex-col items-end gap-4 mb-4"
            >
                <div className="w-full">
                    <ProgressBar
                        progress={progress}
                        done={done}
                        total={total}
                    />
                </div>
                <button
                    type="button"
                    aria-pressed={hideCompleted}
                    onClick={() => setHideCompleted((prev) => !prev)}
                    className={`flex cursor-pointer items-center rounded-full px-4 py-1.5 text-sm backdrop-blur-md transition-colors ${
                        hideCompleted
                            ? "bg-(--game-accent) text-(--game-buttons-primary-text) font-medium hover:bg-(--game-accent)/90"
                            : "bg-(--button-bg)/60 text-white/80 hover:bg-(--button-bg-hover)/60 hover:text-white"
                    }`}
                >
                    <AnimatePresence initial={false}>
                        {hideCompleted && (
                            <motion.span
                                className="flex overflow-hidden"
                                initial={{ width: 0, opacity: 0, scale: 0.4 }}
                                animate={{ width: 24, opacity: 1, scale: 1 }}
                                exit={{ width: 0, opacity: 0, scale: 0.4 }}
                                transition={{ duration: 0.2, ease: "easeIn" }}
                            >
                                <IconCheck size={16} />
                            </motion.span>
                        )}
                    </AnimatePresence>
                    <span>{t("checklist.hideCompleted")}</span>
                </button>
            </motion.div>

            {/* Sin gap: el espacio va dentro de cada fila para que colapse con ella */}
            {/* La key fuerza un montaje limpio al terminar de cargar o al
                cambiar el ajuste. invisible mantiene la lista en el HTML */}
            <div
                key={`${listReady}-${completedAtBottom}`}
                className={`flex flex-col ${listReady ? "" : "invisible"}`}
            >
                <AnimatePresence>
                    {pendingSections.map(renderSection)}
                </AnimatePresence>

                <AnimatePresence>
                    {showCompletedGroup && (
                        <motion.div
                            key="completed-group"
                            initial={{
                                height: 0,
                                opacity: 0,
                                overflow: "hidden",
                            }}
                            animate={{
                                height: "auto",
                                opacity: 1,
                                transitionEnd: { overflow: "visible" },
                            }}
                            exit={{
                                height: 0,
                                opacity: 0,
                                overflow: "hidden",
                                transition: { duration: 0.3, delay: 0.15 },
                            }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                        >
                            <div className="pt-6 pb-1 font-body-condensed tracking-tight text-2xl font-bold text-white/85 relative mb-2">
                                <h2>{t("checklist.completedSection")}</h2>
                            </div>

                            {/* initial={false}: al aparecer el grupo, las filas
                                ya tienen su altura y no animan dos veces */}
                            <AnimatePresence initial={false}>
                                {completedSections.map(renderSection)}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </AnimatePresence>

                {visibleSections.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col items-center gap-3 rounded-2xl bg-(--button-bg)/20 px-4 py-22 text-center text-white/80 border border-dashed border-white/30 text-xl"
                    >
                        <IconConfetti size={32} />
                        <span>{t("checklist.allCompleted")}</span>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
