import { ACRONYM_TOOLTIPS } from "@/components/home/technical-sheet/utils/acronymTooltips";
import { Tooltip } from "@/components/ui/Tooltip";
import useT from "@/hooks/useT";

export function AcronymBadge({ tag }: { tag: string }) {
    const t = useT();

    const labelKey = ACRONYM_TOOLTIPS[tag.toUpperCase()];

    const badge = (
        <span className="cursor-help rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/90">
            {tag}
        </span>
    );

    if (!labelKey) return badge;

    return (
        <Tooltip label={t(labelKey)} position="right">
            {badge}
        </Tooltip>
    );
}