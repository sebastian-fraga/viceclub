import useT from "@/hooks/useT";
import type { TOptions } from "i18next";

interface Props {
    label: string;
    options?: TOptions;
    align?: "center" | "left";
}

export default function Title({ label, options, align = "center" }: Props) {
    const t = useT();
    const isCentered = align === "center";

    return (
        <h2
            className={`text-5xl max-mobile:text-4xl/10 text-white uppercase tracking-wider mb-2 font-body-condensed text-pretty ${
                isCentered ? "text-center max-mobile:px-12" : "text-left"
            }`}
        >
            {t(label, options)}
            <div
                className={`w-full max-w-90 h-0.5 bg-linear-90 from-pink-400 to-transparent to-95% mt-2 ${
                    isCentered
                        ? "max-mobile:mx-auto pt-px mt-4 max-mobile:bg:linear-90 max-mobile:from-pink-400 max-mobile:to-pink-400"
                        : ""
                }`}
            ></div>
        </h2>
    );
}
