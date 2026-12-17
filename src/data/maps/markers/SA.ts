import { MARKER_COLORS } from "./markerColors";

export const SA_MARKERS = {
    tags: {
        category: "collectibles",
        icon: "/assets/images/maps/SA/icons/tag.webp",
        color: MARKER_COLORS.green,
        label: "maps.markers.collectibles.sa.tags",
        singularLabel: "maps.markers.collectibles.sa.tag",
    },
    snapshots: {
        category: "collectibles",
        icon: "/assets/images/maps/SA/icons/snapshot.webp",
        color: MARKER_COLORS.magenta,
        label: "maps.markers.collectibles.sa.snapshots",
        singularLabel: "maps.markers.collectibles.sa.snapshot",
    },
    horseshoes: {
        category: "collectibles",
        icon: "/assets/images/maps/SA/icons/horseshoe.webp",
        color: MARKER_COLORS.sand,
        label: "maps.markers.collectibles.sa.horseshoes",
        singularLabel: "maps.markers.collectibles.sa.horseshoe",
    },
    oysters: {
        category: "collectibles",
        icon: "/assets/images/maps/SA/icons/oyster.webp",
        color: MARKER_COLORS.cyan,
        label: "maps.markers.collectibles.sa.oysters",
        singularLabel: "maps.markers.collectibles.sa.oyster",
    },
    stuntJumps_SA: {
        category: "collectibles",
        icon: "/assets/images/maps/common/stuntJump.webp",
        color: MARKER_COLORS.orange,
        label: "maps.markers.collectibles.common.stuntJumps",
        singularLabel: "maps.markers.collectibles.common.stuntJump",
    },
    bmx: {
        category: "challenges",
        icon: "/assets/images/maps/SA/icons/challenge.webp",
        color: MARKER_COLORS.lime,
        label: "maps.markers.challenges.sa.bmx",
    },
    nrg: {
        category: "challenges",
        icon: "/assets/images/maps/SA/icons/challenge.webp",
        color: MARKER_COLORS.red,
        label: "maps.markers.challenges.sa.nrg",
    },
    chiliad: {
        category: "challenges",
        icon: "/assets/images/maps/SA/icons/chiliad.webp",
        color: MARKER_COLORS.mint,
        label: "The Chiliad Challenge",
    },
    beatTheCock: {
        category: "challenges",
        icon: "/assets/images/maps/SA/icons/beatTheCock.webp",
        color: MARKER_COLORS.pink,
        label: "Beat the Cock!",
    },
    assets: {
        category: "locations",
        icon: "/assets/images/maps/SA/icons/assets.webp",
        color: MARKER_COLORS.violet,
        label: "maps.markers.locations.common.assets",
        singularLabel: "maps.markers.locations.common.asset",
    },
} as const;
