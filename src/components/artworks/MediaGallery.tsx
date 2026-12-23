import Title from "@/components/ui/Title";
import { gamesList, type GameId } from "@/config/games";
import useLocale from "@/hooks/useLocale";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { CategorySwitcher } from "./CategorySwitcher";
import { Lightbox } from "./Lightbox";
import { flattenCategory, getImageUrl } from "./mediaUtils";
import { PRIORITY_IMAGE_COUNT, SectionGrid } from "./SectionGrid";
import type { GameMediaIndex, MediaCategory } from "./types";
import { useLightbox } from "./useLightbox";

import { useCategoryParam } from "@/components/artworks/useCategoryParam";
import useT from "@/hooks/useT";
import { preloadImage } from "@/lib/preloadImage";
import { AnimatePresence, motion } from "framer-motion";
import { flushSync } from "react-dom";
import "./artworks.css";

import { slugify } from "./mediaUtils";

interface Props {
    gameId: GameId;
    gameSlug: string;
    locale: string;
    data: GameMediaIndex;
    sectionSlug?: string;
    initialCategory?: MediaCategory;
}

export function MediaGallery({
    gameId,
    gameSlug,
    locale,
    data,
    sectionSlug,
    initialCategory,
}: Props) {
    const gameInfo = gamesList.find((item) => item.id === gameId);
    const i18n = useT();
    const lang = useLocale();

    const [category, setCategory] = useCategoryParam(initialCategory);

    useEffect(() => {
        document.dispatchEvent(new Event("scroll-to-top"));
    }, [category]);

    const flatImages = useMemo(
        () => flattenCategory(data, category),
        [data, category],
    );
    const lightbox = useLightbox(flatImages, Boolean(sectionSlug));

    const sections = useMemo(() => {
        let offset = 0;

        return Object.entries(data[category])
            .map(([section, images]) => {
                const priorityOffset = offset;
                offset += images.length;

                return { section, images, priorityOffset };
            })
            .filter(
                ({ section }) =>
                    !sectionSlug || slugify(section) === sectionSlug,
            );
    }, [data, category, sectionSlug]);

    const preloadCategory = useCallback(
        (target: MediaCategory) => {
            let remaining = PRIORITY_IMAGE_COUNT;

            for (const [section, images] of Object.entries(data[target])) {
                for (const image of images) {
                    if (remaining <= 0) return;

                    preloadImage(
                        getImageUrl(gameId, target, section, image.id),
                    );
                    remaining--;
                }
            }
        },
        [data, gameId],
    );

    const thumbRefs = useRef(new Map<string, HTMLImageElement>());

    const registerThumb = useCallback(
        (id: string, el: HTMLImageElement | null) => {
            if (el) thumbRefs.current.set(id, el);
            else thumbRefs.current.delete(id);
        },
        [],
    );

    function handleClose() {
        const imgEl = lightbox.current
            ? thumbRefs.current.get(lightbox.current.id)
            : null;

        if (!document.startViewTransition || !imgEl) {
            lightbox.close();
            return;
        }

        document.documentElement.setAttribute("data-vt-gallery", "close");

        const transition = document.startViewTransition(() => {
            imgEl.style.viewTransitionName = "gallery-image";
            flushSync(() => {
                lightbox.close();
            });
        });

        transition.ready.catch(() => {});

        transition.finished
            .catch(() => {})
            .finally(() => {
                imgEl.style.viewTransitionName = "";
                document.documentElement.removeAttribute("data-vt-gallery");
            });
    }

    return (
        <>
            {!sectionSlug && (
                <CategorySwitcher
                    active={category}
                    onChange={setCategory}
                    onPreview={preloadCategory}
                />
            )}

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className={`mx-auto w-full max-w-430 px-4 sm:px-6 lg:px-8 ${
                    sectionSlug ? "mt-0" : "mt-30 max-mobile:mt-0"
                }`}
            >
                {!sectionSlug && (
                    <div className="mb-12 mt-6 max-w-fit">
                        <Title
                            label={i18n("artworks.title", {
                                fullName: gameInfo?.fullName,
                            })}
                        />
                    </div>
                )}

                <AnimatePresence>
                    <motion.div
                        key={category}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        {sections.map(({ section, images, priorityOffset }) => {
                            const sectionId = slugify(section);
                            const basePath = `/${locale}/${gameSlug}/artworks`;

                            const navigationHref = sectionSlug
                                ? `${basePath}?category=${category}#${sectionId}`
                                : `${basePath}/${category}/${sectionId}`;

                            return (
                                <SectionGrid
                                    key={section}
                                    gameId={gameId}
                                    category={category}
                                    section={section}
                                    images={images.map((img) => ({
                                        ...img,
                                        section,
                                    }))}
                                    lang={lang}
                                    priorityOffset={priorityOffset}
                                    onSelect={lightbox.open}
                                    registerThumb={registerThumb}
                                    showAll={Boolean(sectionSlug)}
                                    allHref={navigationHref}
                                />
                            );
                        })}
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            {lightbox.isOpen && lightbox.current && (
                <Lightbox
                    gameId={gameId}
                    category={category}
                    image={lightbox.current}
                    lang={lang}
                    onNext={lightbox.next}
                    onPrev={lightbox.prev}
                    canNext={lightbox.canNext}
                    canPrev={lightbox.canPrev}
                    onClose={handleClose}
                />
            )}
        </>
    );
}
