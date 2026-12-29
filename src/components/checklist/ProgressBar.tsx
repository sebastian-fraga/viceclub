import useT from "@/hooks/useT";
import { motion } from "framer-motion";
import type { ChecklistProgress } from "../../hooks/useChecklistProgress";

interface ProgressBarProps {
    progress: ChecklistProgress;
    done: number;
    total: number;
}

export function ProgressBar({ progress, done, total }: ProgressBarProps) {
    const t = useT();
    const { pct } = progress;

    return (
        <div
            className="flex flex-col gap-2 rounded-2xl bg-(--button-bg)/80 px-5
max-mobile:px-4 pb-6 pt-4 backdrop-blur-sm"
        >
            <div className="flex items-end justify-between gap-4">
                <span className="font-body tracking-wide text-white/90 text-sm">
                    {t("checklist.progress")}
                </span>
                <div className="flex items-baseline gap-3 tabular-nums text-2xl">
                    <span className="font-bold leading-none text-white max-mobile:text-xl">
                        {pct}%
                    </span>
                </div>
            </div>

            <div
                className="relative h-2.5 w-full"
                role="progressbar"
                aria-label={t("checklist.progress")}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
            >
                <div className="absolute inset-0 overflow-hidden bg-white/10 border-black border">
                    <motion.div
                        className="h-full bg-(--game-accent)"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                </div>

                {pct > 0 && pct < 100 && (
                    <motion.div
                        className="absolute top-1/2 h-3.5 w-1 -translate-x-0.5 -translate-y-1/2 bg-(--game-accent) border border-black shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                        initial={{ left: "0%" }}
                        animate={{ left: `${pct}%` }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                )}
            </div>
        </div>
    );
}
