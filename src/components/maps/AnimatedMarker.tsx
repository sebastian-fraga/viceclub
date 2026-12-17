import type { CollectibleData } from "@/components/maps/types";
import { COLLECTIBLE_IMAGE_SIZES } from "@/components/maps/utils/collectibleImage";
import { colorGradient } from "@/components/maps/utils/colorGradient";
import useT from "@/hooks/useT";
import { preloadImage } from "@/lib/preloadImage";
import { motion } from "framer-motion";
import { divIcon } from "leaflet";
import { useMemo } from "react";
import { createPortal } from "react-dom";
import { Marker, Polyline } from "react-leaflet";

const guidePointIconCache = new Map<string, ReturnType<typeof divIcon>>();

export const guidePointIcon = (color: string) => {
    const cached = guidePointIconCache.get(color);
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
            "></div>
        `,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
    });
    guidePointIconCache.set(color, icon);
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

    return (
        <>
            {isSelected && collectible.guide && (
                <>
                    <Polyline
                        positions={[
                            [
                                height - collectible.guide.fromY,
                                collectible.guide.fromX,
                            ],
                            [height - collectible.y, collectible.x],
                        ]}
                        pathOptions={{
                            color: marker.color,
                            dashArray: "6, 8",
                            weight: 3,
                            opacity: 0.9,
                        }}
                    />

                    <Marker
                        position={[
                            height - collectible.guide.fromY,
                            collectible.guide.fromX,
                        ]}
                        icon={guidePointIcon(marker.color)}
                        interactive={false}
                        zIndexOffset={999}
                    />
                </>
            )}

            <Marker
                position={[height - collectible.y, collectible.x]}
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
