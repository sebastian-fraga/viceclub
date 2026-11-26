import useT from "@/hooks/useT";
import { IconX } from "@tabler/icons-react";

type AriaLabelKey = Parameters<ReturnType<typeof useT>>[0];

interface CloseButtonProps {
    onClick: () => void;
    className?: string;
    ariaLabelKey?: AriaLabelKey;
    size?: "md" | "lg" | "xl";
    variant?: "neutral" | "theme";
}

const BUTTON_SIZE = {
    md: "size-8 max-mobile:size-10",
    lg: "size-12",
    xl: "size-16 max-mobile:size-11",
} as const;

const ICON_SIZE = {
    md: 18,
    lg: 22,
} as const;

const VARIANT_COLORS = {
    neutral: "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white backdrop-blur-xs",
    theme: "bg-(--button-bg) text-violet-300 hover:bg-[#252644] !rounded-full",
} as const;

export default function CloseButton({
    onClick,
    className,
    ariaLabelKey,
    size = "md",
    variant = "neutral",
}: CloseButtonProps) {
    const t = useT();
    const isXl = size === "xl";

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={t(ariaLabelKey ?? "common.accessibility.close")}
            className={`grid shrink-0 cursor-pointer place-items-center rounded-md transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${VARIANT_COLORS[variant]} ${BUTTON_SIZE[size]} ${className ?? ""}`}
        >
            {isXl ? (
                <IconX stroke={2} className="size-6 max-mobile:size-4" />
            ) : (
                <IconX size={ICON_SIZE[size]} />
            )}
        </button>
    );
}
