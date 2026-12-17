import { MARKER_COLORS } from "./markerColors";

export const VCS_MARKERS = {
    redBalloons: {
        category: "collectibles",
        icon: "/assets/images/maps/VCS/icons/redBalloons.webp",
        color: MARKER_COLORS.pink,
        label: "maps.markers.collectibles.vcs.redBalloons",
        singularLabel: "maps.markers.collectibles.vcs.redBalloon",
    },
    stuntJumps_VCS: {
        category: "collectibles",
        icon: "/assets/images/maps/common/stuntJump.webp",
        color: MARKER_COLORS.orange,
        label: "maps.markers.collectibles.common.stuntJumps",
        singularLabel: "maps.markers.collectibles.common.stuntJump",
    },
    rampages_VCS: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/rampage.webp",
        color: MARKER_COLORS.magenta,
        label: "maps.markers.sideMissions.common.rampages",
        singularLabel: "maps.markers.sideMissions.common.rampage",
    },
    airRescue: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/helicopter.webp",
        color: MARKER_COLORS.sky,
        label: "maps.markers.sideMissions.vcs.airRescue",
    },
    beachPatrol: {
        category: "sideMissions",
        icon: "/assets/images/maps/VCS/icons/beachPatrol.webp",
        color: MARKER_COLORS.sand,
        label: "maps.markers.sideMissions.vcs.beachPatrol",
    },
    fireCopter: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/helicopter.webp",
        color: MARKER_COLORS.amber,
        label: "maps.markers.sideMissions.vcs.fireCopter",
    },
    viceSights: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/plane.webp",
        color: MARKER_COLORS.blue,
        label: "maps.markers.sideMissions.vcs.touristGuide",
    },
    swingersClub: {
        category: "sideMissions",
        icon: "/assets/images/maps/VCS/icons/swingersClub.webp",
        color: MARKER_COLORS.magenta,
        label: "maps.markers.sideMissions.vcs.swingersClub",
    },
    timedMissions: {
        category: "timeTrials",
        icon: "/assets/images/maps/VCS/icons/timedMission.webp",
        color: MARKER_COLORS.white,
        label: "maps.markers.timeTrials.title",
        singularLabel: "maps.markers.timeTrials.timeTrial",
    },
    skywolf: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/helicopter.webp",
        color: MARKER_COLORS.yellow,
        label: "maps.markers.sideMissions.vcs.skywolf",
    },
    crash: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/crash.webp",
        color: MARKER_COLORS.purple,
        label: "maps.markers.sideMissions.vcs.crash",
    },
    rush: {
        category: "sideMissions",
        icon: "/assets/images/maps/common/crash.webp",
        color: MARKER_COLORS.teal,
        label: "maps.markers.sideMissions.vcs.rush",
    },
} as const;
