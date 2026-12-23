import type { MARKER_COLORS } from "@/data/maps/markers/markerColors";

export interface MapMarker {
    category: MapCategory;
    icon: string;
    color: keyof typeof MARKER_COLORS;
    label: string;
    singularLabel?: string;
}

export const MAP_CATEGORIES = {
    collectibles: {
        label: "maps.markers.collectibles.title",
    },
    sideMissions: {
        label: "maps.markers.sideMissions.title",
    },
    timeTrials: {
        label: "maps.markers.timeTrials.title",
    },
    challenges: {
        label: "maps.markers.challenges.title",
    },
    locations: {
        label: "maps.markers.locations.title",
    },
} as const;

export type MapCategory = keyof typeof MAP_CATEGORIES;
