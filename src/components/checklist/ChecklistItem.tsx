import { Tooltip } from "@/components/ui/Tooltip";
import useLocalePath from "@/hooks/useLocalePath";
import { useLocalizedText } from "@/hooks/useLocalizedText";
import type { ChecklistItemData } from "@/types/checklist";
import {
    IconCheck,
    IconChevronDown,
    IconExternalLink,
    IconProgressAlert,
} from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface ChecklistItemProps {
    item: ChecklistItemData;
    game: string;
    variantId: string;
    checked: boolean;
    onToggle: (id: string) => void;
    hasDropdown?: boolean;
    children?: React.ReactNode;
}

export function ChecklistItem({
    item,
    game,
    variantId,
    checked,
    onToggle,
    hasDropdown = false,
    children,
}: ChecklistItemProps) {
    const { t, i18n } = useTranslation();
    const localizedText = useLocalizedText();
    const lp = useLocalePath();
    const [open, setOpen] = useState(false);

    const toggleDropdown = () => {
        if (hasDropdown) setOpen((prev) => !prev);
    };

    const currentLang = i18n.language.split("-")[0];

    const tooltipText =
        item.tooltip && typeof item.tooltip === "object"
            ? item.tooltip[currentLang as keyof typeof item.tooltip]
            : undefined;

    const ariaLabel = item.texts
        ? item.texts.map((e) => localizedText(e.text)).join(" / ")
        : item.text
          ? localizedText(item.text)
          : "";

    const mapUrl = item.mapSlug
        ? lp(
              `/${game}/mapa?variant=${variantId.toUpperCase()}&type=${item.mapSlug}${
                  item.mapMarker ? `&marker=${item.mapMarker}` : ""
              }`,
          )
        : null;
    return (
        <motion.li
            initial={{ height: 0, opacity: 0, overflow: "hidden" }}
            animate={{
                height: "auto",
                opacity: 1,
                transitionEnd: { overflow: "visible" },
            }}
            exit={{
                height: 0,
                opacity: 0,
                marginTop: -6,
                overflow: "hidden",
                transition: { duration: 0.25, delay: 0.15 },
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`group rounded-md transition-colors duration-300 ${
                checked
                    ? "bg-[color-mix(in_srgb,var(--game-accent)_12%,transparent)] hover:bg-[color-mix(in_srgb,var(--game-accent)_24%,transparent)]"
                    : "bg-[color-mix(in_srgb,var(--button-bg)_14%,transparent)] hover:bg-[color-mix(in_srgb,var(--button-bg)_88%,transparent)]"
            }`}
            data-id={item.id}
        >
            <div
                className="flex items-center gap-3 px-5 py-2.5 cursor-pointer max-mobile:px-2.5 max-mobile:py-2"
                role="checkbox"
                aria-checked={checked}
                aria-label={ariaLabel}
                tabIndex={0}
                onClick={() => onToggle(item.id)}
                onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onToggle(item.id);
                    }
                }}
            >
                <Tooltip
                    position="bottom"
                    label={
                        checked
                            ? t("checklist.markAsIncomplete")
                            : t("checklist.markAsCompleted")
                    }
                >
                    <label
                        className="relative shrink-0 cursor-pointer"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={checked}
                            tabIndex={-1}
                            aria-hidden="true"
                            onChange={() => onToggle(item.id)}
                        />
                        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-colors duration-100 peer-checked:border-(--game-accent) peer-checked:bg-(--game-accent)">
                            <IconCheck
                                size={14}
                                className={`text-black transition-opacity duration-200 ${
                                    checked ? "opacity-100" : "opacity-0"
                                }`}
                            />
                        </span>
                    </label>
                </Tooltip>
                <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                    {item.texts
                        ? item.texts.map((entry, i) => (
                              <span
                                  key={i}
                                  className={`flex items-center gap-2 text-sm transition-colors duration-200 ${
                                      checked
                                          ? "text-indigo-100/60 line-through decoration-indigo-100/20"
                                          : "text-indigo-100/90"
                                  }`}
                              >
                                  {entry.icon && (
                                      <img
                                          src={`/assets/images/icons/blips/${game}/${entry.icon}.webp`}
                                          className="size-6 shrink-0 object-contain"
                                          alt={t(
                                              "checklist.accessibility.entryIcon",
                                          )}
                                          width={24}
                                          height={24}
                                          loading="lazy"
                                      />
                                  )}
                                  <span className="truncate font-bold group-hover:text-white">
                                      {localizedText(entry.text)}
                                  </span>
                              </span>
                          ))
                        : item.text && (
                              <span
                                  className={`flex items-center gap-2 text-sm transition-colors group-hover:text-white/80 ${
                                      checked
                                          ? "text-indigo-100/50 line-through decoration-white/30"
                                          : "text-indigo-100/90"
                                  }`}
                              >
                                  {item.icon && (
                                      <img
                                          src={`/assets/images/icons/blips/${game}/${item.icon}.webp`}
                                          className="size-6 shrink-0 object-contain"
                                          width={24}
                                          height={24}
                                          alt={t(
                                              "checklist.accessibility.entryIcon",
                                          )}
                                          loading="lazy"
                                      />
                                  )}
                                  <div className="flex flex-1 items-center gap-2 min-w-0">
                                      <span className="max-mobile:text-xs font-bold">
                                          {localizedText(item.text)}
                                      </span>

                                      {tooltipText && (
                                          <Tooltip
                                              position="bottom"
                                              mobilePosition="top"
                                              label={tooltipText}
                                          >
                                              <button
                                                  type="button"
                                                  className="shrink-0 text-white/40 transition-colors hover:text-white/80 cursor-help"
                                                  onClick={(e) =>
                                                      e.stopPropagation()
                                                  }
                                                  aria-label={t(
                                                      "checklist.accessibility.tooltip",
                                                  )}
                                              >
                                                  <span
                                                      aria-hidden="true"
                                                      className="flex h-4 w-4 items-center justify-center text-[17px] leading-none"
                                                  >
                                                      <IconProgressAlert />
                                                  </span>
                                              </button>
                                          </Tooltip>
                                      )}

                                      {mapUrl && (
                                          <Tooltip
                                              position="bottom"
                                              label={t("checklist.mapLocation")}
                                          >
                                              <a
                                                  href={mapUrl}
                                                  className="shrink-0 text-white/40 transition-colors hover:text-white/80"
                                                  onClick={(e) =>
                                                      e.stopPropagation()
                                                  }
                                                  aria-label={t(
                                                      "checklist.mapLocation",
                                                  )}
                                              >
                                                  <IconExternalLink size={16} />
                                              </a>
                                          </Tooltip>
                                      )}
                                  </div>
                              </span>
                          )}
                </div>

                {hasDropdown && (
                    <button
                        className="shrink-0 text-white/50 transition-transform hover:text-white/80"
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleDropdown();
                        }}
                    >
                        <motion.span
                            className="flex"
                            animate={{ rotate: open ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <IconChevronDown size={16} />
                        </motion.span>
                    </button>
                )}
            </div>

            {hasDropdown && (
                <AnimatePresence initial={false}>
                    {open && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: "easeInOut" }}
                            className="overflow-hidden"
                        >
                            <div className="px-3 pb-3 pt-1 text-sm text-white/60 max-mobile:px-2.5">
                                {children}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            )}
        </motion.li>
    );
}
