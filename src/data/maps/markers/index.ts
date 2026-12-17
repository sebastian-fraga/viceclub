import type { MapMarker } from "@/components/maps/types/categories";

import { III_MARKERS } from "./III";
import { IV_MARKERS } from "./IV";
import { LCS_MARKERS } from "./LCS";
import { SA_MARKERS } from "./SA";
import { V_MARKERS } from "./V";
import { VC_MARKERS } from "./VC";
import { VCS_MARKERS } from "./VCS";

type GameMarkers = Record<string, MapMarker>;

export const MAP_MARKERS: Record<string, GameMarkers> = {
    III: III_MARKERS,
    VC: VC_MARKERS,
    SA: SA_MARKERS,
    LCS: LCS_MARKERS,
    VCS: VCS_MARKERS,
    IV: IV_MARKERS,
    V: V_MARKERS,
};
