import type { CollectibleData } from "@/components/maps/types";
import { COLLECTIBLE_IMAGE_SIZES } from "@/components/maps/utils/collectibleImage";
import { colorGradient } from "@/components/maps/utils/colorGradient";
import useT from "@/hooks/useT";
import { preloadImage } from "@/lib/preloadImage";
import { motion } from "framer-motion";
import { divIcon, type LatLngTuple } from "leaflet";
import { useMemo } from "react";
import { createPortal } from "react-dom";
import { Marker, Polyline, useMap } from "react-leaflet";

const guidePointIconCache = new Map<string, ReturnType<typeof divIcon>>();
const startPointIconCache = new Map<string, ReturnType<typeof divIcon>>();

const COMPLETED_STYLE = "opacity: 0.7; filter: grayscale(70%);";

export const guidePointIcon = (color: string, isCompleted = false) => {
    const key = `${color}-${isCompleted}`;
    const cached = guidePointIconCache.get(key);
    if (cached) return cached;

    const icon = divIcon({
        className: "",
        html: `
            <div style="
                width: 14px;
                height: 14px;
                background: ${colorGradient(color)};
                border: 2.5px solid #000000;
                border-radius: 100%;
                box-shadow: 0 0 5px rgba(0, 0, 0, 0.9), 0 0 8px ${color};
                ${isCompleted ? COMPLETED_STYLE : ""}
            "></div>
        `,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
    });
    guidePointIconCache.set(key, icon);
    return icon;
};

export const startPointIcon = (
    color: string,
    angle: number,
    isCompleted = false,
) => {
    const key = `${color}-${angle}-${isCompleted}`;
    const cached = startPointIconCache.get(key);
    if (cached) return cached;

    const icon = divIcon({
        className: "",
        html: `
            <div style="position: relative; width: 24px; height: 24px; ${isCompleted ? COMPLETED_STYLE : ""}">
                <div class="animate-ping" style="
                    position: absolute;
                    inset: 0;
                    border: 2px solid ${color};
                    border-radius: 100%;
                "></div>
                <div style="
                    position: relative;
                    box-sizing: border-box;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: ${colorGradient(color)};
                    border: 2.5px solid #000000;
                    border-radius: 100%;
                    box-shadow: 0 0 5px rgba(0, 0, 0, 0.9), 0 0 10px ${color};
                ">
                    <svg width="10" height="10" viewBox="0 0 10 10" style="transform: rotate(${angle}deg);">
                        <path d="M2.5 1 L9 5 L2.5 9 Z" fill="#ffffff" stroke="#000000" stroke-width="1" />
                    </svg>
                </div>
            </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
    });
    startPointIconCache.set(key, icon);
    return icon;
};

interface AnimatedMarkerProps {
    collectible: CollectibleData;
    marker: {
        icon: string;
        color: string;
    };
    height: number;
    isCompleted: boolean;
    isSelected: boolean;
    zoomScale: number;
    imageUrl: string;
    imageSrcSet: string;
    onSelect: () => void;
}

export default function AnimatedMarker({
    collectible,
    marker,
    height,
    isCompleted,
    isSelected,
    zoomScale,
    imageUrl,
    imageSrcSet,
    onSelect,
}: AnimatedMarkerProps) {
    const { customIcon, containerEl } = useMemo(() => {
        const el = document.createElement("div");
        const icon = divIcon({
            className: "custom-leaflet-marker",
            html: el,
            iconSize: [36, 36],
            iconAnchor: [18, 18],
        });
        return { customIcon: icon, containerEl: el };
    }, []);
    const currentScale = isSelected ? zoomScale * 1.25 : zoomScale;

    const t = useT();
    const map = useMap();

    const { guide } = collectible;
    const markerPosition: LatLngTuple = [height - collectible.y, collectible.x];
    const fromPosition: LatLngTuple | null = guide
        ? [height - guide.fromY, guide.fromX]
        : null;
    const startPosition: LatLngTuple | null =
        guide?.startX !== undefined && guide.startY !== undefined
            ? [height - guide.startY, guide.startX]
            : null;

    let startAngle = 0;
    if (startPosition) {
        const from = map.project(startPosition, 0);
        const to = map.project(markerPosition, 0);
        startAngle = Math.round(
            Math.atan2(to.y - from.y, to.x - from.x) * (180 / Math.PI),
        );
    }

    return (
        <>
            {isSelected && fromPosition && (
                <>
                    <Polyline
                        className="guide-flow"
                        positions={
                            startPosition
                                ? [startPosition, markerPosition, fromPosition]
                                : [fromPosition, markerPosition]
                        }
                        pathOptions={{
                            color: marker.color,
                            opacity: isCompleted ? 0.5 : 0.9,
                            dashArray: "6, 8",
                            weight: 3,
                        }}
                    />

                    {startPosition && (
                        <Marker
                            position={startPosition}
                            icon={startPointIcon(
                                marker.color,
                                startAngle,
                                isCompleted,
                            )}
                            interactive={false}
                            zIndexOffset={999}
                        />
                    )}

                    <Marker
                        position={fromPosition}
                        icon={guidePointIcon(marker.color, isCompleted)}
                        interactive={false}
                        zIndexOffset={999}
                    />
                </>
            )}

            <Marker
                position={markerPosition}
                icon={customIcon}
                zIndexOffset={isSelected ? 1000 : 0}
                eventHandlers={{
                    click: () => onSelect(),
                    mouseover: () =>
                        preloadImage(imageUrl, {
                            srcSet: imageSrcSet,
                            sizes: COLLECTIBLE_IMAGE_SIZES,
                        }),
                    mousedown: () =>
                        preloadImage(imageUrl, {
                            srcSet: imageSrcSet,
                            sizes: COLLECTIBLE_IMAGE_SIZES,
                        }),
                }}
            >
                {createPortal(
                    <motion.div
                        initial={false}
                        animate={{
                            scale: isCompleted ? 0.8 : currentScale,
                            opacity: isCompleted ? 0.7 : 1,
                            filter: isCompleted
                                ? "grayscale(70%)"
                                : "grayscale(0%)",
                        }}
                        whileHover={{
                            scale: isCompleted ? 0.9 : currentScale * 1.15,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 25,
                        }}
                        className="size-9 max-mobile:size-8 rounded-md cursor-pointer"
                    >
                        <motion.img
                            src={marker.icon}
                            alt={t("maps.accessibility.collectibleImage")}
                            animate={{
                                boxShadow: isSelected
                                    ? `0 0 0 3px #000000, 0 0 20px ${marker.color}, 0 0 35px ${marker.color}`
                                    : `1px 1px 10px ${marker.color}`,
                            }}
                            transition={{ duration: 0.2 }}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain",
                                display: "block",
                                background: colorGradient(marker.color),
                                borderRadius: "8px",
                                padding: "3px",
                                border: "1px solid",
                                borderColor: `color-mix(in srgb, ${marker.color} 25%, black)`,
                            }}
                        />
                    </motion.div>,
                    containerEl,
                )}
            </Marker>
        </>
    );
}
