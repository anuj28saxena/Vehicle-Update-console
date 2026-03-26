
import type { Update } from "../Features/updates/updates.types";

type Props = {
  updates: Update[];
};

const UpdateList = ({ updates }: Props) => {
  const isLoading = updates.length === 0;

  return (
    <div className="bg-[#0f1623] border border-[#1e2d45] rounded-2xl p-5">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-bold text-base">Recent Updates</h3>
        {isLoading && (
          <span className="text-[10px] font-semibold tracking-widest text-slate-500 uppercase animate-pulse">
            Updating...
          </span>
        )}
      </div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-[#0a1120] border border-[#1e2d45] rounded-xl px-4 py-3 animate-pulse"
            >
              <span className="mt-1 flex-shrink-0 w-2.5 h-2.5 rounded-full bg-slate-700" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-slate-700 rounded w-3/4" />
                <div className="h-2.5 bg-slate-800 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List */}
      {!isLoading && (
        <div className="space-y-2">
          {updates.map((update) => (
            <div
              key={update.id}
              className="flex items-start gap-3 bg-[#0a1120] border border-[#1e2d45] rounded-xl px-4 py-3"
            >
              <span
                className={`mt-1 flex-shrink-0 w-2.5 h-2.5 rounded-full ${
                  update.type === "critical"
                    ? "bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.7)]"
                    : "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.7)]"
                }`}
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-tight text-white">
                  {update.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default UpdateList;