import { IconCaretRightFilled } from "@tabler/icons-react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Tooltip } from "../../ui/Tooltip";

type SidebarGameButtonProps = {
    game: {
        id: string;
        name: string;
    };
    isOpen: boolean;
    isActiveGame: boolean;
    showLabels: boolean;
    onToggle: () => void;
};

function SidebarGameButton({
    game,
    isOpen,
    isActiveGame,
    showLabels,
    onToggle,
}: SidebarGameButtonProps) {
    return (
        <Tooltip label={game.name} position="right" disabled={showLabels}>
            <button
                type="button"
                onClick={onToggle}
                aria-label={game.name}
                aria-expanded={isOpen}
                aria-current={isActiveGame ? "page" : undefined}
            className={clsx(
                    "group flex items-center gap-2 rounded-md px-2 py-1 w-full transition cursor-pointer",
                    "focus-visible:outline-2 focus-visible:outline-indigo-300/70",
                    showLabels ? "justify-start" : "justify-center",
                    isActiveGame
                        ? "bg-(--button-bg)/70"
                        : isOpen
                          ? "bg-(--button-bg)/30"
                          : "hover:bg-(--button-bg)/40",
                )}
            >
                <span className="relative grid place-items-center w-12 h-12 shrink-0">
                    {/* Halo detrás del logo */}
                    <span
                        aria-hidden="true"
                        className={clsx(
                            "absolute inset-1 rounded-full bg-indigo-400/30 blur-md transition duration-300",
                            isActiveGame
                                ? "opacity-100 scale-100"
                                : "opacity-0 scale-50 group-hover:opacity-50 group-hover:scale-100",
                        )}
                    />

                    <img
                        src={`/assets/images/icons/games/logos/${game.id.toUpperCase()}.webp`}
                        alt=""
                        width={48}
                        height={48}
                        className={clsx(
                            "relative w-full h-full object-contain transition duration-300 motion-reduce:transition-none",
                            "group-active:scale-95",
                            isActiveGame
                                ? "scale-105 drop-shadow-md"
                                : "opacity-70 grayscale-50 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110",
                        )}
                        loading="lazy"
                    />
                </span>

                <AnimatePresence>
                    {showLabels && (
                        <motion.span
                            initial={{ opacity: 0, x: -4 }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                transition: { duration: 0.15, delay: 0.08 },
                            }}
                            exit={{
                                opacity: 0,
                                x: -4,
                                transition: { duration: 0.1 },
                            }}
                            className="flex items-center flex-1 min-w-0 gap-2"
                        >
                            <span
                                className={clsx(
                                    "text-sm flex-1 text-left truncate transition-colors",
                                    isActiveGame
                                        ? "text-indigo-200 font-medium"
                                        : "text-slate-300 group-hover:text-slate-100",
                                )}
                            >
                                {game.name}
                            </span>

                            <IconCaretRightFilled
                                size={12}
                                aria-hidden="true"
                                className={clsx(
                                    "shrink-0 text-slate-500 transition duration-300 group-hover:text-slate-400",
                                    isOpen
                                        ? "rotate-90 opacity-100"
                                        : "opacity-30 group-hover:opacity-70",
                                )}
                            />
                        </motion.span>
                    )}
                </AnimatePresence>
            </button>
        </Tooltip>
    );
}

export default SidebarGameButton;
