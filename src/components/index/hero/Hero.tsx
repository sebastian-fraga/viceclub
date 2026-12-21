import { useMediaQuery } from "@/hooks/useMediaQuery";
import useT from "@/hooks/useT";
import {
    AnimatePresence,
    motion,
    useReducedMotion,
    type MotionStyle,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

type HeroImage = {
    src: string;
    position?: string; // object-position en desktop: "X Y"
    mobilePosition?: string; // en mobile solo se nota la X
    mobileTop?: string; // vertical en mobile: de "0%" a "-20%"
};

const HERO_IMAGES: HeroImage[] = [
    {
        src: "/assets/images/hero/1.webp",
        position: "50% -20%",
        mobilePosition: "65% 20%",
        mobileTop: "-5%",
    },
    {
        src: "/assets/images/hero/2.webp",
        position: "50% -15%",
        mobilePosition: "65% 20%",
        mobileTop: "0%",
    },
    {
        src: "/assets/images/hero/3.webp",
        position: "50% 45%",
        mobilePosition: "70% 20%",
        mobileTop: "-10%",
    },
    {
        src: "/assets/images/hero/4.webp",
        position: "50% 25%",
        mobilePosition: "75% 20%",
        mobileTop: "0%",
    },
    {
        src: "/assets/images/hero/5.webp",
        position: "0% 90%",
        mobilePosition: "65% 20%",
        mobileTop: "-20%",
    },
    {
        src: "/assets/images/hero/6.webp",
        position: "50% -15%",
        mobilePosition: "35% 20%",
        mobileTop: "-10%",
    },
    {
        src: "/assets/images/hero/7.webp",
        position: "50% -15%",
        mobilePosition: "50% 20%",
        mobileTop: "0%",
    },
    {
        src: "/assets/images/hero/8.webp",
        position: "50% -30%",
        mobilePosition: "35% 20%",
        mobileTop: "0%",
    },
];

const ROTATE_INTERVAL_MS = 9500;

function shuffle<T>(array: T[]): T[] {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function buildDeck(previousLast?: HeroImage): HeroImage[] {
    const deck = shuffle(HERO_IMAGES);

    if (deck[0] === previousLast && deck.length > 1) {
        [deck[0], deck[1]] = [deck[1], deck[0]];
    }

    return deck;
}

function preload(src: string) {
    const img = new Image();
    img.src = src;
}

export default function Hero() {
    const t = useT();
    const shouldReduceMotion = useReducedMotion();
    const isPortrait = useMediaQuery("(orientation: portrait)");

    const [deck, setDeck] = useState<HeroImage[]>(HERO_IMAGES);
    const [index, setIndex] = useState(0);
    const [hasRotated, setHasRotated] = useState(false);

    const nextDeckRef = useRef<HeroImage[] | null>(null);

    useEffect(() => {
        const [first, ...rest] = HERO_IMAGES;
        setDeck([first, ...shuffle(rest)]);
    }, []);

    useEffect(() => {
        if (shouldReduceMotion) return;

        const isLast = index + 1 >= deck.length;

        if (isLast && !nextDeckRef.current) {
            nextDeckRef.current = buildDeck(deck[deck.length - 1]);
        }

        const next = isLast ? nextDeckRef.current?.[0] : deck[index + 1];

        if (next) preload(next.src);
    }, [deck, index, shouldReduceMotion]);

    useEffect(() => {
        if (shouldReduceMotion || deck.length === 0) return;

        const timeout = setTimeout(() => {
            setHasRotated(true);

            if (index + 1 >= deck.length) {
                setDeck(
                    nextDeckRef.current ?? buildDeck(deck[deck.length - 1]),
                );
                nextDeckRef.current = null;
                setIndex(0);
                return;
            }

            setIndex((prevIndex) => prevIndex + 1);
        }, ROTATE_INTERVAL_MS);

        return () => clearTimeout(timeout);
    }, [deck, index, shouldReduceMotion]);

    const currentImage = deck[index] ?? HERO_IMAGES[0];
    const isFirstPaint = !hasRotated;

    const imageInitial = shouldReduceMotion
        ? { opacity: 0 }
        : { opacity: 0, scale: 1.08, x: isPortrait ? "0%" : "-2%" };

    const imageAnimate = shouldReduceMotion
        ? { opacity: 1 }
        : { opacity: 1, scale: 1.12, x: isPortrait ? "0%" : "2%" };

    const rise = (y: number) =>
        shouldReduceMotion
            ? { initial: false as const }
            : {
                  initial: { opacity: 0, y },
                  animate: { opacity: 1, y: 0 },
              };

    return (
        <section className="relative flex bg-[#171723] h-[calc(100dvh-var(--header-height))] min-h-125 w-full items-end justify-start overflow-hidden pl-22 max-mobile:pl-0 max-mobile:border-none border-b-2 border-slate-100/10">
            <div className="absolute inset-0 z-0" aria-hidden="true">
                <AnimatePresence mode="sync">
                    <motion.img
                        key={currentImage.src}
                        src={currentImage.src}
                        alt={t("index.welcome.accessibility.heroImage")}
                        fetchPriority={isFirstPaint ? "high" : undefined}
                        style={
                            {
                                "--pos": currentImage.position,
                                "--pos-mobile": currentImage.mobilePosition,
                                "--top-mobile": currentImage.mobileTop,
                            } as MotionStyle
                        }
                        initial={imageInitial}
                        animate={imageAnimate}
                        exit={{
                            opacity: 0,
                        }}
                        transition={{
                            opacity: {
                                duration: 1.2,
                                ease: "easeInOut",
                            },
                            scale: {
                                duration: ROTATE_INTERVAL_MS / 1000,
                                ease: "linear",
                            },
                            x: {
                                duration: ROTATE_INTERVAL_MS / 1000,
                                ease: "linear",
                            },
                        }}
                        className="absolute inset-0 h-full w-full object-cover object-(--pos) max-mobile:object-(--pos-mobile) max-mobile:h-[120%] max-mobile:top-(--top-mobile)"
                    />
                </AnimatePresence>

                <div className="absolute inset-0 bg-linear-to-bl max-mobile:bg-linear-to-b from-black/0 from-0% to-[#171723] to-100% max-mobile:from-20% max-mobile:via-[#171723]/80 max-mobile:via-60% max-mobile:to-90%" />
            </div>

            <div className="relative z-10 flex flex-col items-start max-mobile:items-center gap-8 max-mobile:gap-5 px-6 pb-42 max-mobile:pb-8 text-start max-mobile:text-center">
                <motion.h1
                    {...rise(40)}
                    transition={{
                        duration: 0.9,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-8xl max-mobile:text-6xl text-balance text-yellow-100 uppercase font-body-condensed"
                >
                    {t("index.welcome.title")}
                </motion.h1>

                <motion.p
                    {...rise(30)}
                    transition={{
                        duration: 0.8,
                        delay: 0.2,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="max-w-xl text-pretty text-2xl max-mobile:text-lg text-violet-200 font-medium"
                >
                    {t("index.welcome.description")}
                </motion.p>

                <motion.a
                    href="#explore"
                    {...rise(20)}
                    transition={{
                        duration: 0.7,
                    }}
                    className="mt-4 rounded-full bg-pink-200 px-10 max-mobile:px-12 max-mobile:py-4 py-5 text-2xl max-mobile:text-lg font-semibold tracking-wide text-[hsl(262,24%,25%)] transition-colors duration-500 hover:bg-pink-300 hover:text-[hsl(262,44%,25%)] relative"
                >
                    <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full bg-pink-400/40 blur-md animate-pulse"
                    />
                    {t("index.welcome.button")}
                </motion.a>
            </div>
        </section>
    );
}
