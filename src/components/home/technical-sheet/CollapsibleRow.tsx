import { LABEL_STYLES } from "@/components/home/technical-sheet/utils/labelStyles";
import useT from "@/hooks/useT";
import { IconChevronDown } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";

interface CollapsibleRowProps {
    label: string;
    children: React.ReactNode;
}

export function CollapsibleRow({ label, children }: CollapsibleRowProps) {
    const t = useT();
    const [open, setOpen] = useState(false);
    const contentId = useId();

    return (
        <div
            className="rounded-md bg-(--button-bg-hover)/40"
            role="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls={contentId}
        >
            <dt>
                <button className="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-left transition-colors duration-300 hover:bg-(--button-bg-hover)">
                    <span className={`shrink-0 ${LABEL_STYLES}`}>
                        {t(label)}
                    </span>
                    <motion.span
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-neutral-100"
                    >
                        <IconChevronDown size={16} />
                    </motion.span>
                </button>
            </dt>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.dd
                        id={contentId}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="px-3 pb-3">{children}</div>
                    </motion.dd>
                )}
            </AnimatePresence>
        </div>
    );
}
