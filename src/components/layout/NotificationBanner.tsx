import { sanityClient, urlFor } from "@/lib/app/sanityClient";
import { PortableText } from "@portabletext/react";
import {
    IconExternalLink,
    IconMessageFilled,
    IconX,
} from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./NotificationBanner.css";

type Lang = "es" | "en" | "fr" | "pt";

interface BannerData {
    _id: string;
    active: boolean;
    text: Partial<Record<Lang, string>>;
    link?: string;
    image?: any;
    startDate?: string;
    endDate?: string;
    gradient?: keyof typeof GRADIENTS;
    textColor?: keyof typeof TEXT_COLORS;
    modalBlocks?: ({ _key: string } & Partial<Record<Lang, any[]>>)[];
}

const backgroundStyles =
    "absolute w-1/4 max-mobile:w-16 h-full bg-no-repeat bg-cover";

const BANNER_FIELDS = `
    _id, active, text, link, image, startDate, endDate, gradient, textColor, modalBlocks
`;

const bannerQuery = `
    *[_type == "notificationBanner" && active == true][0]{ ${BANNER_FIELDS} }
`;

const STORAGE_KEY = "notification-banner-dismissed";
const BANNER_HEIGHT_PX = "60px";

const BANNER_TRANSITION = {
    duration: 0.7,
    ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

const GRADIENTS = {
    violet: {
        bg: "from-[#907FC1] via-[#b684cf] to-[#907FC1]",
        glow: "bg-[#cc98e2]",
        pulse: {
            from: "hsl(290, 27%, 59%)",
            to: "hsl(290, 42%, 59%)",
        },
    },
    orange: {
        bg: "from-[#AD7CB0] via-[#EEBFAE] to-[#AD7CB0]",
        glow: "bg-[#EEBFAE]",
        pulse: {
            from: "hsl(26, 51%, 78%)",
            to: "hsl(26, 81%, 78%)",
        },
    },
};

const TEXT_COLORS = {
    white: "text-white",
    black: "text-gray-900",
    violet: "text-[#583660]",
};

export default function NotificationBanner() {
    const { i18n, t } = useTranslation();
    const [banner, setBanner] = useState<BannerData | null>(null);
    const [loading, setLoading] = useState(true);
    const [dismissed, setDismissed] = useState(false);
    const [visible, setVisible] = useState(true);
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const previewId = new URLSearchParams(window.location.search).get(
            "banner",
        );

        const request = previewId
            ? sanityClient.fetch<BannerData | null>(
                  `*[_type == "notificationBanner" && _id == $previewId][0]{ ${BANNER_FIELDS} }`,
                  { previewId },
              )
            : sanityClient.fetch<BannerData | null>(bannerQuery);

        request
            .then((data) => {
                console.log("[Banner] Data:", data);
                console.log("[Banner] Preview ID:", previewId);
                console.log("[Banner] Active:", data?.active);
                console.log("[Banner] ID:", data?._id);
                if (!data) return;

                if (
                    !previewId &&
                    localStorage.getItem(STORAGE_KEY) === data._id
                ) {
                    setDismissed(true);
                    return;
                }

                setBanner(data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY <= 190);

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleAfterSwap = () => {
            requestAnimationFrame(() => {
                setVisible(window.scrollY <= 190);
            });
        };

        document.addEventListener("astro:after-swap", handleAfterSwap);
        return () =>
            document.removeEventListener("astro:after-swap", handleAfterSwap);
    }, []);

    useEffect(() => {
        document.documentElement.style.setProperty(
            "--banner-height",
            banner && visible && !dismissed ? BANNER_HEIGHT_PX : "0px",
        );
    }, [banner, visible, dismissed]);

    const handleClose = () => {
        if (!banner) return;
        localStorage.setItem(STORAGE_KEY, banner._id);
        setDismissed(true);
    };

    if (loading || !banner) return null;

    const colors = GRADIENTS[banner.gradient ?? "violet"] ?? GRADIENTS.violet;
    const textColor =
        TEXT_COLORS[banner.textColor ?? "white"] ?? TEXT_COLORS.white;
    const lang = i18n.language as Lang;

    const modalBlocks = (banner.modalBlocks ?? [])
        .map((block) => ({
            key: block._key,
            content: block[lang]?.length ? block[lang] : block.es,
        }))
        .filter((block) => block.content?.length);
    const hasModal = modalBlocks.length > 0;
    const openModal = () => dialogRef.current?.showModal();

    return (
        <>
            <AnimatePresence mode="wait">
                {visible && !dismissed && (
                    <motion.a
                        key={banner._id}
                        initial={{ y: "-100%" }}
                        animate={{ y: 0, transition: BANNER_TRANSITION }}
                        exit={{ y: "-100%", transition: BANNER_TRANSITION }}
                        style={{
                            height: BANNER_HEIGHT_PX,
                            willChange: "transform",
                        }}
                        className={`group z-50 bg-linear-90 ${colors.bg} w-full fixed top-0 left-0 right-0 flex justify-center items-center ${hasModal || banner.link ? "cursor-pointer" : "cursor-default"}`}
                        href={hasModal ? undefined : banner.link}
                        role={hasModal ? "button" : undefined}
                        tabIndex={hasModal ? 0 : undefined}
                        onClick={(e) => {
                            if (!hasModal) return;
                            e.preventDefault();
                            openModal();
                        }}
                        onKeyDown={(e) => {
                            if (
                                hasModal &&
                                e.target === e.currentTarget &&
                                (e.key === "Enter" || e.key === " ")
                            ) {
                                e.preventDefault();
                                openModal();
                            }
                        }}
                    >
                        <div className="relative w-full h-full flex justify-center items-center overflow-hidden">
                            <div
                                className="banner-pulse"
                                style={
                                    {
                                        "--pulse-from": colors.pulse.from,
                                        "--pulse-to": colors.pulse.to,
                                    } as React.CSSProperties
                                }
                            />
                            <div
                                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-full ${colors.glow} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-600 z-10 pointer-events-none`}
                            />

                            <div
                                className={`${backgroundStyles} left-0 bg-[url(/assets/images/app/banner_notif.svg)] z-20`}
                                style={{ backgroundPosition: "100% center" }}
                            />

                            <div
                                className={`relative z-30 flex items-center justify-center text-base max-mobile:text-xs font-semibold ${textColor} transition tracking-widest max-mobile:tracking-normal duration-500 gap-3 max-mobile:gap-2 group-hover:scale-102 max-mobile:px-14 max-mobile:max-w-full max-mobile:min-w-0`}
                            >
                                {banner.image && (
                                    <img
                                        src={urlFor(banner.image)
                                            .width(120)
                                            .quality(80)
                                            .url()}
                                        alt=""
                                        className="w-12 max-mobile:w-7 h-full max-mobile:h-7 object-cover z-0 pointer-events-none shrink-0"
                                    />
                                )}
                                <span className="text-[20px] max-mobile:text-base max-mobile:leading-tight max-mobile:line-clamp-2 max-mobile:text-center max-mobile:text-balance">
                                    {banner.text[lang] ?? banner.text.es}

                                    {hasModal ? (
                                        <IconMessageFilled
                                            size={20}
                                            className="inline-block ml-2 align-[-0.15em] max-mobile:size-4 max-mobile:ml-1"
                                            aria-hidden="true"
                                        />
                                    ) : banner.link ? (
                                        <IconExternalLink
                                            size={20}
                                            className="inline-block ml-2 align-[-0.15em] max-mobile:size-4 max-mobile:ml-1"
                                            aria-hidden="true"
                                        />
                                    ) : null}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleClose();
                                }}
                                className={`p-1.5 max-mobile:p-1 mr-2 max-mobile:mr-1 cursor-pointer backdrop:blur-2xl text-white absolute right-2 max-mobile:right-1 hover:scale-110 rounded-lg border border-transparent hover:border-white/40 hover:bg-slate-200/10 transition-all z-12000`}
                                aria-label={t("index.banner.close")}
                            >
                                <IconX
                                    size={18}
                                    className="max-mobile:hidden"
                                />
                                <IconX
                                    size={15}
                                    className="hidden max-mobile:block"
                                />
                            </button>

                            <div
                                className={`${backgroundStyles} right-0 bg-[url(/assets/images/app/banner_notif_2.svg)] z-20`}
                                style={{ backgroundPosition: "0% center" }}
                            />
                        </div>
                    </motion.a>
                )}
            </AnimatePresence>

            {hasModal && (
                <dialog
                    ref={dialogRef}
                    onClick={(e) => {
                        if (e.target === e.currentTarget)
                            e.currentTarget.close();
                    }}
                    data-lenis-prevent
                    className="m-auto w-[90%] max-w-xl overflow-hidden rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm transition duration-300 starting:open:opacity-0 starting:open:scale-95"
                >
                    <div className="relative text-gray-800">
                        <div className={`h-3 bg-linear-90 ${colors.bg}`} />

                        <button
                            type="button"
                            onClick={() => dialogRef.current?.close()}
                            aria-label={t("index.banner.close")}
                            className="absolute right-3 top-6 cursor-pointer rounded-full p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                        >
                            <IconX size={20} />
                        </button>

                        <div className="banner-modal">
                            {modalBlocks.map((block) => (
                                <div key={block.key}>
                                    <PortableText value={block.content!} />
                                </div>
                            ))}
                        </div>
                    </div>
                </dialog>
            )}
        </>
    );
}
