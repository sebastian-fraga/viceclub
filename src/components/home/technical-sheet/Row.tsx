import { LABEL_STYLES } from "@/components/home/technical-sheet/utils/labelStyles";
import useT from "@/hooks/useT";

export function Row({
    label,
    children,
    vertical = false,
}: {
    label: string;
    children: React.ReactNode;
    vertical?: boolean;
}) {
    const t = useT();

    return (
        <div
            className={`rounded-md bg-(--button-bg-hover)/40 px-3 py-2.5 ${
                vertical
                    ? "flex flex-col items-start gap-2"
                    : "flex items-start justify-between gap-3 max-mobile:gap-2"
            }`}
        >
            <dt className={`shrink-0 pt-1 ${LABEL_STYLES}`}>{t(label)}</dt>

            <dd className="text-right text-base font-bold leading-snug text-neutral-50 max-mobile:text-sm">
                {children}
            </dd>
        </div>
    );
}
