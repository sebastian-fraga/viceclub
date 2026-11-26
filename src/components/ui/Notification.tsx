import type { ReactNode } from "react";

interface Props {
    message: ReactNode;
}

export default function Notification({ message }: Props) {
    return (
        <div className="max-w-100 min-h-20 px-4 bg-linear-90 from-slate-950 to-slate-950/70 backdrop-blur-md rounded-xs py-3.5 text-lg max-mobile:text-sm font-thin border border-black text-white tracking-wide flex flex-wrap items-center justify-start">
            <span className="inline">{message}</span>
        </div>
    );
}
