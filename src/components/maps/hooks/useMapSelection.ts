import type { CollectibleData } from "@/components/maps/types";
import { type MapCategory } from "@/components/maps/types/categories";
import { useEffect, useMemo, useState } from "react";

interface UseMapSelectionParams {
    data: Partial<Record<MapCategory, Record<string, CollectibleData[]>>>;
    gameId: string;
    height: number;
}

interface PreviousSelection {
    hiddenTypes: Set<string>;
    isolated: boolean;
}

const getHiddenKey = (gameId: string) => `hidden_types_${gameId}`;

function loadHiddenTypes(gameId: string): Set<string> {
    try {
        const saved = localStorage.getItem(getHiddenKey(gameId));
        return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
        return new Set();
    }
}

function persistHiddenTypes(gameId: string, types: Set<string>) {
    try {
        localStorage.setItem(
            getHiddenKey(gameId),
            JSON.stringify(Array.from(types)),
        );
    } catch {
        // localStorage access denied
    }
}

function updateMapUrl(type: string | null) {
    const url = new URL(window.location.href);

    if (type) {
        url.searchParams.set("type", type);
    } else {
        url.searchParams.delete("type");
    }

    url.searchParams.delete("marker");

    window.history.replaceState({}, "", url);
}

export function useMapSelection({
    data,
    gameId,
    height,
}: UseMapSelectionParams) {
    const [hiddenTypes, setHiddenTypes] = useState<Set<string>>(() => {
        if (typeof window === "undefined") return new Set();

        const searchParams = new URLSearchParams(window.location.search);
        const typeParam = searchParams.get("type");

        if (!typeParam) return loadHiddenTypes(gameId);

        const allTypes = Object.values(data).flatMap((typesRecord) =>
            typesRecord ? Object.keys(typesRecord) : [],
        );

        const targetType = allTypes.find(
            (type) => type === typeParam || type === `${typeParam}_${gameId}`,
        );

        if (!targetType) return loadHiddenTypes(gameId);

        return new Set(allTypes.filter((type) => type !== targetType));
    });

    const [markerParam] = useState<string | null>(() => {
        if (typeof window === "undefined") return null;

        return new URLSearchParams(window.location.search).get("marker");
    });

    const [isolated, setIsolated] = useState<boolean>(() =>
        Boolean(markerParam),
    );

    const [focusedType, setFocusedType] = useState<string | null>(() => {
        if (typeof window === "undefined") return null;

        const typeParam = new URLSearchParams(window.location.search).get(
            "type",
        );

        if (!typeParam) return null;

        const allTypes = Object.values(data).flatMap((typesRecord) =>
            typesRecord ? Object.keys(typesRecord) : [],
        );

        return (
            allTypes.find(
                (type) =>
                    type === typeParam || type === `${typeParam}_${gameId}`,
            ) ?? null
        );
    });

    const [previousSelection, setPreviousSelection] =
        useState<PreviousSelection | null>(() => {
            if (typeof window === "undefined") return null;

            const typeParam = new URLSearchParams(window.location.search).get(
                "type",
            );

            if (!typeParam) return null;

            const allTypes = Object.values(data).flatMap((typesRecord) =>
                typesRecord ? Object.keys(typesRecord) : [],
            );

            const targetType = allTypes.find(
                (type) =>
                    type === typeParam || type === `${typeParam}_${gameId}`,
            );

            if (!targetType) return null;

            return {
                hiddenTypes: loadHiddenTypes(gameId),
                isolated: false,
            };
        });

    const selectedMarker = useMemo(() => {
        if (!markerParam) return null;

        const typeParam = new URLSearchParams(window.location.search).get(
            "type",
        );

        if (!typeParam) return null;

        const allTypes = Object.values(data).flatMap((typesRecord) =>
            typesRecord ? Object.entries(typesRecord) : [],
        );

        const [type, collectibles] =
            allTypes.find(
                ([type]) =>
                    type === typeParam || type === `${typeParam}_${gameId}`,
            ) ?? [];

        if (!type || !collectibles) return null;

        const collectible = collectibles.find(
            (item) => item.id === markerParam,
        );

        if (!collectible) return null;

        return {
            type,
            collectible,
            totalForType: collectibles.length,
        };
    }, [data, gameId, markerParam]);

    const [selectedCollectible, setSelectedCollectible] = useState<{
        type: string;
        collectible: CollectibleData;
        totalForType: number;
    } | null>(null);

    useEffect(() => {
        if (!selectedMarker) return;
        setSelectedCollectible(selectedMarker);
    }, [selectedMarker]);

    const focusTarget = useMemo<[number, number] | null>(() => {
        if (!selectedCollectible) return null;

        return [
            height - selectedCollectible.collectible.y,
            selectedCollectible.collectible.x,
        ];
    }, [selectedCollectible, height]);

    const handleFocusType = (type: string) => {
        if (focusedType === type && previousSelection) {
            setHiddenTypes(previousSelection.hiddenTypes);
            setIsolated(previousSelection.isolated);
            setFocusedType(null);
            setPreviousSelection(null);

            updateMapUrl(null);
            return;
        }

        if (!previousSelection) {
            setPreviousSelection({
                hiddenTypes: new Set(hiddenTypes),
                isolated,
            });
        }

        const allTypes = Object.values(data).flatMap((typesRecord) =>
            typesRecord ? Object.keys(typesRecord) : [],
        );

        setFocusedType(type);
        setIsolated(false);
        setHiddenTypes(new Set(allTypes.filter((item) => item !== type)));

        updateMapUrl(type.replace(`_${gameId}`, ""));
    };

    const handleToggleType = (type: string) => {
        const next = new Set(hiddenTypes);

        if (next.has(type)) {
            next.delete(type);
        } else {
            next.add(type);
        }

        setFocusedType(null);
        setPreviousSelection(null);
        setIsolated(false);
        setHiddenTypes(next);

        persistHiddenTypes(gameId, next);
        updateMapUrl(null);
    };

    const handleSetTypesHidden = (types: string[], hidden: boolean) => {
        const next = new Set(hiddenTypes);

        for (const type of types) {
            if (hidden) {
                next.add(type);
            } else {
                next.delete(type);
            }
        }

        setFocusedType(null);
        setPreviousSelection(null);
        setIsolated(false);
        setHiddenTypes(next);

        persistHiddenTypes(gameId, next);
        updateMapUrl(null);
    };

    const visibleData = useMemo(() => {
        const result: Partial<
            Record<MapCategory, Record<string, CollectibleData[]>>
        > = {};

        if (isolated && selectedMarker) {
            for (const [categoryKey, typesRecord] of Object.entries(data) as [
                MapCategory,
                Record<string, CollectibleData[]> | undefined,
            ][]) {
                if (!typesRecord?.[selectedMarker.type]) continue;

                result[categoryKey] = {
                    [selectedMarker.type]: [selectedMarker.collectible],
                };
            }

            return result;
        }

        if (hiddenTypes.size === 0) return data;

        for (const [categoryKey, typesRecord] of Object.entries(data) as [
            MapCategory,
            Record<string, CollectibleData[]> | undefined,
        ][]) {
            if (!typesRecord) continue;

            result[categoryKey] = Object.fromEntries(
                Object.entries(typesRecord).filter(
                    ([type]) => !hiddenTypes.has(type),
                ),
            );
        }

        return result;
    }, [data, hiddenTypes, isolated, selectedMarker]);

    return {
        hiddenTypes,
        setHiddenTypes,
        isolated,
        setIsolated,
        selectedMarker,
        selectedCollectible,
        setSelectedCollectible,
        focusTarget,
        handleToggleType,
        handleSetTypesHidden,
        handleFocusType,
        focusedType,
        visibleData,
        markerParam,
    };
}
