
import type { Update } from "../Features/updates/updates.types";

type Props = {
  updates: Update[];
};

const AlertBanner = ({ updates }: Props) => {
  const criticalUpdate = updates.find((update) => update.type == "critical");

  if (!criticalUpdate) {
    return null;
  }

  return (
    <div role="alert" aria-live="assertive" className="flex flex-wrap items-center justify-between gap-4 bg-[#1a0d0d] border border-red-900/60 rounded-xl px-4 py-3.5 mb-4 shadow-[0_0_24px_rgba(220,38,38,0.08)]">

      {/* Left — icon + text */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Warning icon box */}
        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center">
          <svg
            className="w-4 h-4 text-red-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
            />
          </svg>
        </div>

        {/* Title + message */}
        <div className="min-w-0">
          <p className="text-white font-bold text-sm leading-tight">
            Engine Failure Detected
          </p>
          <p className="text-slate-400 text-s mt-0.5 truncate">
            {criticalUpdate.message}
          </p>
        </div>
      </div>

      {/* Right — action button */}
      <button className="flex-shrink-0 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 active:scale-95 border border-red-500/40 text-red-400 text-s font-semibold transition-all duration-150 whitespace-nowrap">
        View Diagnostic
      </button>
    </div>
  );
};

export default AlertBanner;