import type { GameId } from "@/config/games";
import { gamesList } from "@/config/games";
import useT from "@/hooks/useT";

interface GameSelectorProps {
    selected: GameId[];
    onChange: (selected: GameId[]) => void;
}

export function GameSelector({ selected, onChange }: GameSelectorProps) {
    const toggleGame = (id: GameId) => {
        if (selected.includes(id)) {
            onChange(selected.filter((g) => g !== id));
        } else {
            onChange([...selected, id]);
        }
    };

    const t = useT();

    return (
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2 max-mobile:grid-cols-1">
            {gamesList.map((game) => {
                const isChecked = selected.includes(game.id);

                return (
                    <label
                        key={game.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-md pl-3 pr-5 py-5 text-sm transition-colors select-none max-mobile:gap-2 max-mobile:pl-2 max-mobile:pr-4  max-mobile:py-1.5 ${
                            isChecked
                                ? "bg-red-500/10 text-white font-medium"
                                : "text-white/70 hover:bg-white/5 font-normal"
                        }`}
                    >
                        <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={isChecked}
                            onChange={() => toggleGame(game.id)}
                        />

                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-white/25 bg-white/5 transition-colors peer-checked:border-none peer-checked:bg-red-500/80 peer-focus-visible:ring-2 peer-focus-visible:ring-red-300/60 max-mobile:h-3.5 max-mobile:w-3.5">
                            {isChecked && (
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    className="h-3 w-3 text-white max-mobile:h-2.5 max-mobile:w-2.5"
                                >
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                            )}
                        </span>

                        <img
                            src={`/assets/images/icons/games/logos/${game.id}.webp`}
                            alt={t("common.accessibility.gameIcon", {
                                game: game.id,
                            })}
                            className="w-12 shrink-0 object-contain max-mobile:w-8"
                        />

                        <span className="text-sm/5 max-mobile:text-xs max-mobile:line-clamp-2">
                            {game.fullName}
                        </span>
                    </label>
                );
            })}
        </div>
    );
}
