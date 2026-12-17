import { MARKER_COLORS } from "./markerColors";

export const IV_MARKERS = {
    flyingRats: {
        category: "collectibles",
        icon: "/assets/images/maps/IV/icons/flyingRat.webp",
        color: MARKER_COLORS.silver,
        label: "maps.markers.collectibles.iv.flyingRats",
        singularLabel: "maps.markers.collectibles.iv.flyingRat",
    },
    stuntJumps_IV: {
        category: "collectibles",
        icon: "/assets/images/maps/common/stuntJump.webp",
        color: MARKER_COLORS.orange,
        label: "maps.markers.collectibles.common.stuntJumps",
        singularLabel: "maps.markers.collectibles.common.stuntJump",
    },
    seagulls: {
        category: "collectibles",
        icon: "/assets/images/maps/IV/icons/seagull.webp",
        color: MARKER_COLORS.cyan,
        label: "maps.markers.collectibles.iv.seagulls",
        singularLabel: "maps.markers.collectibles.iv.seagull",
    },
    underTheBridge: {
        category: "challenges",
        icon: "/assets/images/maps/common/underTheBridge.webp",
        color: MARKER_COLORS.cyan,
        label: "maps.markers.challenges.common.underTheBridgeChallenges",
        singularLabel: "maps.markers.challenges.common.underTheBridge",
    },
    randomCharacters: {
        category: "sideMissions",
        icon: "/assets/images/maps/IV/icons/randomCharacter.webp",
        color: MARKER_COLORS.mint,
        label: "maps.markers.sideMissions.iv.randomCharacters",
        singularLabel: "maps.markers.sideMissions.iv.randomCharacter",
    },
    steviesCars: {
        category: "sideMissions",
        icon: "/assets/images/maps/IV/icons/steviesCars.webp",
        color: MARKER_COLORS.amber,
        label: "maps.markers.sideMissions.iv.steviesCars",
        singularLabel: "maps.markers.sideMissions.iv.steviesCar",
    },
} as const;
