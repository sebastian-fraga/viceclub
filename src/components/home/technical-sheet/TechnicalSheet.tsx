import { AcronymBadge } from "@/components/home/technical-sheet/AcronymBadge";
import { CollapsibleRow } from "@/components/home/technical-sheet/CollapsibleRow";
import { DateLine } from "@/components/home/technical-sheet/Dateline";
import { PlatformChip } from "@/components/home/technical-sheet/PlatformChip";
import { Row } from "@/components/home/technical-sheet/Row";
import { parseTag } from "@/components/home/technical-sheet/utils/parseTag";
import useT from "@/hooks/useT";
import type { Game } from "@/types/game";
import { motion } from "framer-motion";
import Title from "../../ui/Title";

interface TechSheetProps {
    variantId: string;
    developers: string[];
    publisher: string;
    producer: string;
    writers: string[];
    platforms: string[];
    dates: Game["technicalSheet"]["dates"];
    engines: string[];
    sales?: string;
}

function SalesValue({ value }: { value: string }) {
    const { text, tag } = parseTag(value);

    return (
        <>
            <span className="text-(--game-accent)">{text}</span>
            {tag && (
                <span className="block text-xs font-medium text-neutral-300">
                    {tag}
                </span>
            )}
        </>
    );
}

export default function TechSheet({
    variantId,
    developers,
    publisher,
    producer,
    writers,
    dates,
    engines,
    sales,
}: TechSheetProps) {
    const t = useT();

    const releaseDates = (
        <div className="mt-2 flex flex-col gap-5">
            {dates.map((entry, i) => (
                <div key={i} className="flex flex-col gap-2 ml-1">
                    <div className="flex flex-wrap gap-1.5">
                        {entry.platforms.map((p) => (
                            <PlatformChip key={p} label={p} />
                        ))}
                    </div>

                    <div className="flex flex-col gap-1 ml-4">
                        {entry.dates.map((date) => (
                            <DateLine key={date.key} date={date} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
    return (
        <motion.section
            className="flex flex-col items-start gap-3 max-mobile:w-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
                once: true,
                amount: 0.15,
            }}
            transition={{
                duration: 0.4,
                ease: "easeOut",
            }}
        >
            <Title label="home.titles.technicalSheet" align="left" />

            <div className="mt-8 w-full max-w-lg rounded-2xl bg-(--button-bg) p-4 shadow-2xl shadow-black/40 max-mobile:mt-5 max-mobile:p-3">
                <img
                    src={`/assets/images/main/boxarts/portada_${variantId}.webp`}
                    alt={t("common.accessibility.coverArt", { variantId })}
                    className="mx-auto mb-4 block w-full rounded-lg max-mobile:mb-3"
                />

                <dl className="flex flex-col gap-1.5 text-sm">
                    <Row
                        label={
                            developers.length > 1
                                ? "home.technicalSheet.developers"
                                : "home.technicalSheet.developer"
                        }
                    >
                        {developers.map((d) => (
                            <span key={d} className="block">
                                {d}
                            </span>
                        ))}
                    </Row>

                    <Row label="home.technicalSheet.publisher">{publisher}</Row>

                    <Row label="home.technicalSheet.producer">{producer}</Row>

                    <Row label="home.technicalSheet.writers">
                        {writers.map((w) => (
                            <span key={w} className="block">
                                {w}
                            </span>
                        ))}
                    </Row>

                    <Row label="home.technicalSheet.engine">
                        {engines.map((engine) => {
                            const { text, tag } = parseTag(engine);

                            return (
                                <span key={engine} className="block">
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: text,
                                        }}
                                    />
                                    {tag && (
                                        <>
                                            {" "}
                                            <AcronymBadge tag={tag} />
                                        </>
                                    )}
                                </span>
                            );
                        })}
                    </Row>

                    {sales && (
                        <Row label="home.technicalSheet.sales">
                            <SalesValue value={t(sales)} />
                        </Row>
                    )}
                </dl>

                <div className="mt-1.5 rounded-md">
                    {dates.length > 1 ? (
                        <div className="cursor-pointer rounded-md transition-colors duration-400 hover:bg-(--button-bg-hover)">
                            <CollapsibleRow label="home.technicalSheet.releaseDate">
                                {releaseDates}
                            </CollapsibleRow>
                        </div>
                    ) : (
                        <Row label="home.technicalSheet.releaseDate" vertical>
                            {releaseDates}
                        </Row>
                    )}
                </div>
            </div>
        </motion.section>
    );
}
