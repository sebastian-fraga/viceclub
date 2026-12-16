import useT from "@/hooks/useT";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import type { RadioStation } from "./types/types";

import RadioImage from "@/components/radio/RadioImage";
import CountBadge from "@/components/ui/CountBadge";
import type { GameId } from "@/config/games";

interface StationSelectorProps {
    game: GameId;
    stations: RadioStation[];
    activeStationId: string | null;
    onSelect: (stationId: string) => void;
}

export function StationSelector({
    game,
    stations,
    activeStationId,
    onSelect,
}: StationSelectorProps) {
    const t = useT();
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollUp, setCanScrollUp] = useState(false);
    const [canScrollDown, setCanScrollDown] = useState(false);

    const updateScrollState = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollUp(el.scrollTop > 0);
        setCanScrollDown(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
    };

    const handleScroll = () => updateScrollState();

    if (stations.length === 0) {
        return (
            <div className="flex flex-col px-4 py-6 rounded-full bg-[color-mix(in_oklch,var(--radio-station-accent)_30%,black)]">
                <h3 className="mb-4 text-2xl font-medium text-[color-mix(in_oklch,var(--radio-station-accent)_20%,white)]">
                    {t("radio.stations.title")}
                </h3>
                <p className="text-sm text-slate-400">
                    {t("radio.emptySelector")}
                </p>
            </div>
        );
    }

    const maskParts = [
        canScrollUp ? "transparent 0%, black 10%" : "black 0%",
        canScrollDown ? "black 90%, transparent 100%" : "black 100%",
    ];
    const maskImage = `linear-gradient(to bottom, ${maskParts.join(", ")})`;

    return (
        <motion.div
            className="flex flex-col pl-3 py-6 rounded-4xl bg-[color-mix(in_oklch,var(--radio-station-accent)_45%,transparent)] shadow-2xl shadow-pink-300/5 text-slate-50 min-h-0 h-full"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
        >
            <div className="flex items-center gap-3 mb-3 pl-4 max-mobile:pl-3">
                <h3 className=" text-2xl max-mobile:text-xl font-body-condensed text-[color-mix(in_oklch,var(--radio-station-accent)_20%,white)]">
                    {t("radio.stations.title")}
                </h3>
                <CountBadge
                    count={stations.length}
                    backgroundColor="color-mix(in oklch, var(--radio-station-accent) 90%, black)"
                    color="color-mix(in oklch, var(--radio-station-accent) 15%, white)"
                />
            </div>

            <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="grid content-start justify-items-center 2xl:grid-cols-3 grid-cols-2 gap-x-4 gap-y-8 overflow-y-auto h-full min-h-0 p-3 scroll-radio overscroll-y-contain"
                data-lenis-prevent
                style={{ maskImage, WebkitMaskImage: maskImage }}
            >
                {stations.map((station, index) => {
                    const isActive = station.id === activeStationId;
                    const stationName = station.displayNameKey
                        ? t(station.displayNameKey)
                        : station.displayName;

                    return (
                        <motion.div
                            key={station.id}
                            className="flex flex-col items-center gap-2 w-full"
                            initial={{ opacity: 0, y: 10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 24,
                                delay: index * 0.04,
                            }}
                            onAnimationComplete={updateScrollState}
                        >
                            <motion.button
                                onClick={() => onSelect(station.id)}
                                aria-pressed={isActive}
                                whileTap={{ scale: 0.95 }}
                                animate={{ scale: isActive ? 1.05 : 1 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 20,
                                }}
                                className={clsx(
                                    "group relative bg-[color-mix(in_oklch,var(--radio-station-accent)_30%,black)] rounded-2xl px-2 py-8 flex-1 w-full min-h-40 flex flex-col items-center justify-center transition-[background-color,border-color,box-shadow] duration-300 cursor-pointer border border-white/7 hover:ring-4 hover:ring-[color-mix(in_oklch,var(--radio-station-accent)_50%,white)] focus-visible:border-yellow-200 outline-none overflow-hidden",
                                    isActive &&
                                        "border-violet-300 bg-[#37344D] border ring-4 ring-[color-mix(in_oklch,var(--radio-station-accent)_70%,white)] transition-all duration-150",
                                )}
                            >
                                <div className="relative flex items-center justify-center">
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-2 rounded-full opacity-40 blur-xl"
                                        style={{
                                            background:
                                                "radial-gradient(circle, var(--radio-station-accent), transparent 70%)",
                                        }}
                                    />

                                    <div className="relative w-26 h-auto transition-transform duration-360 group-hover:scale-108 filter-[drop-shadow(0_1px_1px_rgb(0_0_0/50%))_drop-shadow(0_0_6px_color-mix(in_oklch,var(--radio-station-accent)_30%,transparent))] rounded-xl">
                                        <RadioImage
                                            station={station}
                                            game={game}
                                        />
                                    </div>
                                </div>
                                <span className="absolute bottom-3 left-1/2 text-white font-bold tracking-wide uppercase -translate-x-1/2 text-xs truncate max-w-[90%] text-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 max-mobile:opacity-100 max-mobile:translate-y-0 transition-all duration-200">
                                    {stationName}
                                </span>
                            </motion.button>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
