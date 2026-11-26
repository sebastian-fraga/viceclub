import useT from "@/hooks/useT";
import { Trans } from "react-i18next";

interface Props {
    paragraphs: string[];
}

export default function HomeParagraphs({ paragraphs }: Props) {
    const t = useT();

    return (
        <div className="my-12 flex flex-col gap-6 max-mobile:gap-9 max-mobile:pr-0">
            {paragraphs.map((paragraph) => (
                <p
                    key={paragraph}
                    className="max-w-[110ch] text-pretty text-xl/9 text-white/90 max-mobile:text-base/7 tracking-wide"
                >
                    <Trans
                        i18nKey={paragraph}
                        components={{
                            b: <strong className="tracking-tight" />,
                            i: <em className="text-white/80" />,
                        }}
                    />
                </p>
            ))}
        </div>
    );
}
