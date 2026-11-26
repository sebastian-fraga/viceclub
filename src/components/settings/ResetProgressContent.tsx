import { gamesList, type GameId } from "@/config/games";
import {
    resetChecklistProgress,
    resetMapProgress,
} from "@/utils/resetProgress";
import { IconRefreshAlert } from "@tabler/icons-react";
import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { GameSelector } from "./ui/GameSelector";

export type ResetTarget = "checklist" | "map";

interface ResetProgressContentProps {
    target: ResetTarget;
    onCancel: () => void;
    onSuccess: (count: number) => void;
}

const targetLabelKeys: Record<ResetTarget, string> = {
    checklist: "sidebar.sections.checklist",
    map: "sidebar.sections.map",
};

export function ResetProgressContent({
    target,
    onCancel,
    onSuccess,
}: ResetProgressContentProps) {
    const { t } = useTranslation();
    const [selected, setSelected] = useState<GameId[]>([]);

    const handleConfirm = () => {
        if (selected.length === 0) return;

        if (target === "checklist") {
            resetChecklistProgress(selected);
        } else {
            resetMapProgress(selected);
        }

        onSuccess(selected.length);
    };

    const allGameIds = gamesList.map((g) => g.id);
    const isAllSelected = selected.length === allGameIds.length;

    const handleToggleAll = () => {
        if (isAllSelected) {
            setSelected([]);
        } else {
            setSelected(allGameIds);
        }
    };

    const buttonStyle =
        "w-full px-5 py-2.5 text-sm rounded-md transition cursor-pointer duration-300 max-mobile:flex-1";

    return (
        <div className="w-full h-full flex gap-6 py-1 max-mobile:flex-col max-mobile:gap-3">
            <div className="flex-1 min-w-0 min-h-0 my-2 flex flex-col">
                <button
                    type="button"
                    onClick={handleToggleAll}
                    className="self-start text-xs text-red-200/80 hover:text-red-100 underline underline-offset-4 shrink-0 transition cursor-pointer py-1.5 mb-1"
                >
                    {isAllSelected
                        ? t("common.buttons.unselectAll")
                        : t("common.buttons.selectAll")}
                </button>

                <div className="flex-1 min-h-0 overflow-y-auto scroll-settings">
                    <GameSelector selected={selected} onChange={setSelected} />
                </div>
            </div>

            <aside className="w-70 shrink-0 flex flex-col gap-3.5 rounded-xl bg-red-500/5 p-5 max-mobile:w-full max-mobile:gap-2 max-mobile:rounded-md max-mobile:p-3">
                <div className="p-2 w-fit rounded-md bg-red-500/10 max-mobile:hidden">
                    <IconRefreshAlert size={18} className="text-red-400" />
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-base text-red-200 max-mobile:text-sm">
                        {t(targetLabelKeys[target])}
                    </span>

                    {selected.length > 0 && (
                        <span className="text-xs text-pretty text-gray-300">
                            {t("settings.resetProgress.summary", {
                                count: selected.length,
                            })}
                        </span>
                    )}
                </div>

                <p className="text-xs text-pretty text-gray-400 max-mobile:hidden">
                    {t("settings.resetProgress.description")}
                </p>

                <div className="mt-auto flex flex-col gap-2.5 max-mobile:mt-0 max-mobile:flex-row-reverse">
                    <button
                        type="button"
                        onClick={handleConfirm}
                        disabled={selected.length === 0}
                        className={clsx(
                            buttonStyle,
                            "font-medium bg-red-500/80 hover:bg-red-500 disabled:opacity-40 disabled:hover:bg-red-500/80 disabled:cursor-not-allowed text-white",
                        )}
                    >
                        {t("common.buttons.reset")}
                        {selected.length > 0 && ` (${selected.length})`}
                    </button>

                    <button
                        type="button"
                        onClick={onCancel}
                        className={clsx(
                            buttonStyle,
                            "bg-white/10 text-white/80 hover:bg-white/15",
                        )}
                    >
                        {t("common.buttons.cancel")}
                    </button>
                </div>
            </aside>
        </div>
    );
}
