import { divIcon, marker, type LatLng, type Map } from "leaflet";
import { useMapEvents } from "react-leaflet";

const ENABLE_COORDINATE_PICKER = import.meta.env.DEV;

function showFeedback(map: Map, position: LatLng, ok: boolean) {
    const symbol = ok ? "M3 8.5 L6.5 12 L13 4.5" : "M4 4 L12 12 M12 4 L4 12";

    const icon = divIcon({
        className: "",
        html: `
            <div style="
                box-sizing: border-box;
                width: 28px;
                height: 28px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: ${ok ? "var(--button-bg)" : "#ef4444"};
                border: 2px solid #000000;
                border-radius: 100%;
            ">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="${symbol}" pathLength="1" stroke="#ffffff" stroke-width="2.5"
                        stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" />
                </svg>
            </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
    });

    const feedback = marker(position, {
        icon,
        interactive: false,
        zIndexOffset: 2000,
    }).addTo(map);

    const element = feedback.getElement();
    const circle = element?.firstElementChild;
    const path = element?.querySelector("path");

    path?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: 100,
        delay: 50,
        fill: "both",
    });

    const animation = circle?.animate(
        [
            { transform: "scale(0)", opacity: 0, offset: 0 },
            { transform: "scale(1.2)", opacity: 1, offset: 0.2 },
            { transform: "scale(1)", opacity: 1, offset: 0.3 },
            { transform: "scale(1)", opacity: 1, offset: 0.75 },
            { transform: "scale(1)", opacity: 0, offset: 1 },
        ],
        { duration: 950, fill: "forwards" },
    );

    if (animation) animation.onfinish = () => feedback.remove();
}

export function CoordinatesPicker({ height }: { height: number }) {
    if (!ENABLE_COORDINATE_PICKER) return null;

    const copy = async (text: string, position: LatLng) => {
        try {
            await navigator.clipboard.writeText(text);
            showFeedback(map, position, true);
        } catch (error) {
            console.error("No se pudo copiar:", error);
            showFeedback(map, position, false);
        }
    };

    const map = useMapEvents({
        // left click to copy normal coords
        click(e) {
            const x = Math.round(e.latlng.lng);
            const y = Math.round(height - e.latlng.lat);

            copy(`"x": ${x}, "y": ${y}`, e.latlng);
        },

        // right click: guide coords | Alt + right click: start coords
        contextmenu(e) {
            e.originalEvent.preventDefault();

            const x = Math.round(e.latlng.lng);
            const y = Math.round(height - e.latlng.lat);

            const coordinates = e.originalEvent.altKey
                ? `"startX": ${x}, "startY": ${y}`
                : `"guide": { "fromX": ${x}, "fromY": ${y} }`;

            copy(coordinates, e.latlng);
        },
    });

    return null;
}
