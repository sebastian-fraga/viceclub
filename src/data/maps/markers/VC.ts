import { MARKER_COLORS } from "./markerColors";

export const VC_MARKERS = {
    hiddenPackages_VC: {
        category: "collectibles",
        icon: "/assets/images/maps/VC/icons/hiddenPackage.webp",
        color: MARKER_COLORS.green,
        label: "maps.markers.collectibles.common.hiddenPackages",
        singularLabel: "maps.markers.collectibles.common.hiddenPackage",
    },
    stuntJumps_VC: {
        category: "collectibles",
        icon: "/assets/images/maps/common/stuntJump.webp",
        color: MARKER_COLORS.orange,
        label: "maps.markers.collectibles.common.stuntJumps",
        singularLabel: "maps.markers.collectibles.common.stuntJump",
    },
    rampages_VC: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/rampage.webp",
        color: MARKER_COLORS.purple,
        label: "maps.markers.sideMissions.common.rampages",
        singularLabel: "maps.markers.sideMissions.common.rampage",
    },
    pizzaBoy_VC: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/pizzaBoy.webp",
        color: MARKER_COLORS.amber,
        label: "maps.markers.sideMissions.common.pizzaBoy",
    },
    chopperCheckpoint_VC: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/helicopter.webp",
        color: MARKER_COLORS.sky,
        label: "maps.markers.sideMissions.vc.chopperCheckpoint",
    },
    offRoad_VC: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/offRoad.webp",
        color: MARKER_COLORS.lime,
        label: "maps.markers.sideMissions.common.offRoadMissions",
        singularLabel: "maps.markers.sideMissions.common.offRoadMission",
    },
    rcMission_VC: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/rc.webp",
        color: MARKER_COLORS.yellow,
        label: "maps.markers.sideMissions.common.rcMissions",
        singularLabel: "maps.markers.sideMissions.vc.rcMission",
    },
    storeRobbery_VC: {
        category: "sideMissions",
        icon: "/assets/images/maps/VC/icons/storeRobbery.webp",
        color: MARKER_COLORS.black,
        label: "maps.markers.sideMissions.vc.storeRobberies",
        singularLabel: "maps.markers.sideMissions.vc.storeRobbery",
    },
    safehouses_VC: {
        category: "locations",
        icon: "/assets/images/maps/common/safehouse.webp",
        color: MARKER_COLORS.mint,
        label: "maps.markers.locations.common.safehouses",
        singularLabel: "maps.markers.locations.common.safehouse",
    },
} as const;
