import Title from "@/components/ui/Title";
import { Tooltip } from "@/components/ui/Tooltip";
import type { GameId } from "@/config/games";
import { useLocalizedText } from "@/hooks/useLocalizedText";
import useT from "@/hooks/useT";
import type { CompletionRewardsData } from "@/types/checklist";
import { IconProgressAlert } from "@tabler/icons-react";
import { motion, type Variants } from "framer-motion";

interface CompletionRewardsProps {
    rewards: CompletionRewardsData[];
    game: GameId;
    variantId: string;
    startDelay?: number;
}

const headerVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: "easeOut" },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: "easeOut" },
    },
};

const listVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.04 } },
};

export default function CompletionRewards({
    game,
    variantId,
    rewards,
    startDelay = 0.6,
}: CompletionRewardsProps) {
    const t = useT();
    const i18n = useLocalizedText();

    const sectionVariants: Variants = {
        hidden: {},
        show: {
            transition: {
                delayChildren: startDelay,
            },
        },
    };

    return (
        <motion.section
            className="flex flex-col gap-4"
            variants={sectionVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
        >
            <motion.div
                className="max-w-fit flex flex-col gap-8"
                variants={headerVariants}
            >
                <Title label={t("checklist.rewards.title")} />
            </motion.div>

            {rewards.length > 0 ? (
                <div className="relative">
                    <motion.div
                        className="relative flex items-center gap-4 pb-4 pt-4 max-mobile:flex-col max-mobile:items-start max-mobile:gap-2"
                        variants={headerVariants}
                    >
                        <p className="text-base text-white/90">
                            {t("checklist.rewards.paragraph")}
                        </p>
                    </motion.div>

                    <motion.ol
                        className="flex flex-col gap-4 max-mobile:gap-2"
                        variants={listVariants}
                    >
                        {rewards.map((reward, index) => {
                            const tooltipText = reward.tooltipText
                                ? i18n(reward.tooltipText)
                                : undefined;

                            return (
                                <motion.li key={index} variants={itemVariants}>
                                    <div className="flex items-center gap-3.5 rounded-2xl px-6 py-3 font-body-condensed shadow-2xl transition duration-400 max-mobile:px-5 max-mobile:py-2.5 bg-(--button-bg)/20 hover:bg-(--button-bg)/50 shadow-(color:--button-bg-hover)/5">
                                        <span className="flex size-6 shrink-0 items-center justify-center text-base font-bold tabular-nums text-(--game-accent)">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <div className="flex min-w-0 flex-1 items-center gap-2">
                                            <span className="text-lg font-bold leading-snug text-white/90 cursor-default max-mobile:text-[16px]">
                                                {i18n(reward.item)}
                                            </span>
                                            {tooltipText && (
                                                <Tooltip
                                                    position="bottom"
                                                    mobilePosition="top"
                                                    label={tooltipText}
                                                >
                                                    <button
                                                        type="button"
                                                        className="shrink-0 cursor-help text-white/40 transition-colors hover:text-white/80"
                                                        aria-label={t(
                                                            "checklist.accessibility.tooltip",
                                                        )}
                                                    >
                                                        <IconProgressAlert
                                                            size={16}
                                                            aria-hidden="true"
                                                        />
                                                    </button>
                                                </Tooltip>
                                            )}
                                        </div>
                                    </div>
                                </motion.li>
                            );
                        })}
                    </motion.ol>
                </div>
            ) : (
                <motion.p
                    className="rounded-2xl bg-(--button-bg)/45 p-4 pl-6 font-body-condensed text-lg text-white/80"
                    variants={itemVariants}
                >
                    {t("checklist.rewards.empty")}
                </motion.p>
            )}
        </motion.section>
    );
}
