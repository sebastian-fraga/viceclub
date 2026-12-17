import { Tooltip } from "@/components/ui/Tooltip";
import useT from "@/hooks/useT";
import {
    IconCoffee,
    IconHeart,
    IconHeartHandshake,
    IconProgressHelp,
} from "@tabler/icons-react";

const buttonClasses =
    "flex items-center justify-center gap-2 w-full mobile:w-auto text-black bg-white pl-4 pr-2 py-2 mobile:pl-6 mobile:pr-4 mobile:py-3 rounded-md transition text-sm font-medium whitespace-nowrap";

export default function Support() {
    const t = useT();
    return (
        <div className="flex flex-col gap-3 w-full mobile:w-auto">
            <div className="flex flex-col gap-1">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-200">
                    <IconHeartHandshake size={17} className="text-pink-300" />
                    {t("footer.support.title")}
                </span>

                <p className="max-w-md text-xs text-slate-400 leading-relaxed text-pretty mb-2">
                    {t("footer.support.subtitle")}
                </p>
            </div>

            <div className="flex flex-col mobile:flex-row items-center gap-3 w-full mobile:w-auto">
                <a
                    href="https://cafecito.app/sebastianfraga"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClasses} hover:bg-sky-100`}
                >
                    <IconCoffee
                        stroke={1.5}
                        className="text-sky-500 shrink-0"
                    />
                    Invitame un Cafecito
                    <span className="ml-1 pl-2 border-l border-black/10 flex items-center justify-center w-7 shrink-0 max-mobile:hidden">
                        <Tooltip label={t("footer.support.tooltips.cafecito")}>
                            <span className="inline-flex items-center text-slate-500 hover:text-black transition-colors">
                                <IconProgressHelp size={17} />
                            </span>
                        </Tooltip>
                    </span>
                </a>

                <a
                    href="https://ko-fi.com/T6T71RM9WX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonClasses} hover:bg-red-100`}
                >
                    <IconHeart stroke={1.5} className="text-red-500 shrink-0" />
                    Support me on Ko-fi
                    <span className="ml- pl-2 border-l border-black/10 flex items-center justify-center w-7 shrink-0 max-mobile:hidden">
                        <Tooltip label={t("footer.support.tooltips.ko-fi")}>
                            <span className="inline-flex items-center text-slate-500 hover:text-black transition-colors">
                                <IconProgressHelp size={17} />
                            </span>
                        </Tooltip>
                    </span>
                </a>
            </div>
        </div>
    );
}
