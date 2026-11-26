import { AcronymBadge } from "@/components/home/technical-sheet/AcronymBadge";
import useT from "@/hooks/useT";
import type { Game } from "@/types/game";

export function DateLine({
    date,
}: {
    date: Game["technicalSheet"]["dates"][number]["dates"][number];
}) {
    const t = useT();

    return (
        <span className="inline-flex items-center gap-2 text-sm font-medium tabular-nums text-neutral-100 max-mobile:text-xs">
            {t(date.key)}
            {date.tag && <AcronymBadge tag={date.tag} />}
        </span>
    );
}