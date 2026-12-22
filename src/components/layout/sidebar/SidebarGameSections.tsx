import useLocalePath from "@/hooks/useLocalePath";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";

import { Tooltip } from "@/components/ui/Tooltip";
import { SECTIONS_METADATA, type GameId, type SectionId } from "@/config/games";

type SidebarGameSectionsProps = {
    gameId: GameId;
    sections: SectionId[];
    isOpen: boolean;
    isActiveGame: boolean;
    activeSection: SectionId | null;
    showLabels: boolean;
};

function gameHref(gameId: GameId, sectionId: SectionId) {
    return `/${gameId.toUpperCase()}/${sectionId}`;
}

function SidebarGameSections({
    gameId,
    sections,
    isOpen,
    isActiveGame,
    activeSection,
    showLabels,
}: SidebarGameSectionsProps) {
    const { t } = useTranslation();
    const lp = useLocalePath();

    return (
        <AnimatePresence initial={false}>
            {isOpen && (
                <motion.div
                    key="sections"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className={clsx(
                        "flex flex-col gap-0.5 overflow-hidden",
                        showLabels ? "ml-2 pl-2" : "pl-0",
                    )}
                >
                    {sections.map((sectionId) => {
                        const meta = SECTIONS_METADATA[sectionId];
                        const label = t(meta.label);

                        const active =
                            isActiveGame && activeSection === sectionId;

                        const Icon = active
                            ? (meta.activeIcon ?? meta.icon)
                            : meta.icon;

                        // Clases compartidas entre el item activo y el link
                        const itemClass = clsx(
                            "group flex items-center gap-2 max-mobile:gap-3 rounded-full px-2 py-1.5 max-mobile:p-3 w-full",
                            showLabels ? "justify-start" : "justify-center",
                        );

                        // Contenido compartido: icono + texto
                        const content = (
                            <>
                                <Icon
                                    size={16}
                                    aria-hidden="true"
                                    className={clsx(
                                        "shrink-0 max-mobile:size-5 transition duration-200 motion-reduce:transition-none",
                                        active
                                            ? "text-indigo-300 drop-shadow-[0_0_6px_var(--color-indigo-400)]"
                                            : "group-hover:scale-110 group-hover:text-indigo-300 group-active:scale-95",
                                    )}
                                />

                                <span
                                    className={
                                        showLabels
                                            ? "text-xs truncate"
                                            : "sr-only"
                                    }
                                >
                                    {label}
                                </span>
                            </>
                        );

                        return (
                            <Tooltip
                                key={sectionId}
                                label={label}
                                position="right"
                                disabled={showLabels}
                            >
                                {active ? (
                                    <span
                                        aria-current="page"
                                        className={clsx(
                                            itemClass,
                                            "bg-(--button-bg)/30 text-indigo-200/90 font-medium cursor-default",
                                        )}
                                    >
                                        {content}
                                    </span>
                                ) : (
                                    <a
                                        data-game-id={gameId}
                                        href={lp(gameHref(gameId, sectionId))}
                                        className={clsx(
                                            itemClass,
                                            "transition text-indigo-200/50 hover:text-indigo-200 hover:bg-(--button-bg)/30",
                                            "focus-visible:outline-2 focus-visible:outline-indigo-300/70",
                                        )}
                                    >
                                        {content}
                                    </a>
                                )}
                            </Tooltip>
                        );
                    })}
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default SidebarGameSections;
