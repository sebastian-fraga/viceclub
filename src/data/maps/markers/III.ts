import { MARKER_COLORS } from "./markerColors";

export const III_MARKERS = {
    hiddenPackages_III: {
        category: "collectibles",
        icon: "/assets/images/maps/III/icons/hiddenPackage.webp",
        color: MARKER_COLORS.green,
        label: "maps.markers.collectibles.common.hiddenPackages",
        singularLabel: "maps.markers.collectibles.common.hiddenPackage",
    },
    stuntJumps_III: {
        category: "collectibles",
        icon: "/assets/images/maps/common/stuntJump.webp",
        color: MARKER_COLORS.orange,
        label: "maps.markers.collectibles.common.stuntJumps",
        singularLabel: "maps.markers.collectibles.common.stuntJump",
    },
    rampages_III: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/rampage.webp",
        color: MARKER_COLORS.sky,
        label: "maps.markers.sideMissions.common.rampages",
        singularLabel: "maps.markers.sideMissions.common.rampage",
    },
    rcMission_III: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/rc.webp",
        color: MARKER_COLORS.yellow,
        label: "maps.markers.sideMissions.common.rcMissions",
        singularLabel: "maps.markers.sideMissions.iii.rcToyz",
    },
    offRoad_III: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/offRoad.webp",
        color: MARKER_COLORS.lime,
        label: "maps.markers.sideMissions.common.offRoadMissions",
        singularLabel: "maps.markers.sideMissions.common.offRoadMission",
    },
} as const;
