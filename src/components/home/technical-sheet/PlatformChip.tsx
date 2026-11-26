export function PlatformChip({ label }: { label: string }) {
    return (
        <span className="rounded-full bg-(--game-buttons-primary-background) text-(--game-buttons-primary-text) px-5 py-1 text-sm font-medium max-mobile:px-4 max-mobile:text-[14px]">
            {label}
        </span>
    );
}
