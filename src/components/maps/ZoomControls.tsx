import useT from "@/hooks/useT";
import { IconMinus, IconPlus } from "@tabler/icons-react";
import { useMap } from "react-leaflet";

export default function ZoomControls() {
    const i18n = useT();
    const map = useMap();

    const buttonStyles =
        "flex size-10 cursor-pointer items-center justify-center text-white/80 transition-colors hover:bg-(--game-accent)/20 hover:text-(--game-accent) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white/70 max-mobile:size-9 max-mobile:text-white";

    const iconStyles = "max-mobile:size-4";

    return (
        <div className="absolute right-4 bottom-4 z-1000 flex flex-col divide-y divide-white/10 overflow-hidden rounded-md bg-(--button-bg-hover) max-mobile:right-3 max-mobile:bottom-3 max-mobile:rounded-lg">
            <button
                type="button"
                onClick={() => map.zoomIn()}
                aria-label={i18n("common.accessibility.zoomIn")}
                className={buttonStyles}
            >
                <IconPlus size={18} className={iconStyles} />
            </button>

            <button
                type="button"
                onClick={() => map.zoomOut()}
                aria-label={i18n("common.accessibility.zoomOut")}
                className={buttonStyles}
            >
                <IconMinus size={18} className={iconStyles} />
            </button>
        </div>
    );
}
