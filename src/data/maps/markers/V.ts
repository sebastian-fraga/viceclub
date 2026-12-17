import { MARKER_COLORS } from "./markerColors";

export const V_MARKERS = {
    spaceshipParts: {
        category: "collectibles",
        icon: "/assets/images/maps/V/icons/spaceshipParts.webp",
        color: MARKER_COLORS.green,
        label: "maps.markers.collectibles.v.spaceshipParts",
        singularLabel: "maps.markers.collectibles.v.spaceshipPart",
    },
    letterScraps: {
        category: "collectibles",
        icon: "/assets/images/maps/V/icons/letterScrap.webp",
        color: MARKER_COLORS.yellow,
        label: "maps.markers.collectibles.v.letterScraps",
        singularLabel: "maps.markers.collectibles.v.letterScrap",
    },
    stuntJumps_V: {
        category: "collectibles",
        icon: "/assets/images/maps/common/stuntJump.webp",
        color: MARKER_COLORS.orange,
        label: "maps.markers.collectibles.common.stuntJumps",
        singularLabel: "maps.markers.collectibles.common.stuntJump",
    },
    underTheBridge: {
        category: "challenges",
        icon: "/assets/images/maps/common/underTheBridge.webp",
        color: MARKER_COLORS.cyan,
        label: "maps.markers.challenges.common.underTheBridgeChallenges",
        singularLabel: "maps.markers.challenges.common.underTheBridge",
    },
    knifeFlights: {
        category: "challenges",
        icon: "/assets/images/maps/V/icons/knifeFlights.webp",
        color: MARKER_COLORS.violet,
        label: "maps.markers.challenges.v.knifeFlights",
        singularLabel: "maps.markers.challenges.v.knifeFlight",
    },
} as const;
