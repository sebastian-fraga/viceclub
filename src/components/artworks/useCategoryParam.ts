import type { MediaCategory } from "@/components/artworks/types";
import { useUrlParam } from "@/hooks/useUrlParam";

const CATEGORIES: MediaCategory[] = ["artworks", "screenshots"];
const DEFAULT_CATEGORY: MediaCategory = "artworks";

export function useCategoryParam(
    initialCategory: MediaCategory = DEFAULT_CATEGORY,
) {
    return useUrlParam("category", CATEGORIES, initialCategory);
}
