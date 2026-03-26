
import type { Update } from "../Features/updates/updates.types";

type Props = {
  updates: Update[];
};

const InsightsCard = ({ updates }: Props) => {
  const totalUpdates = updates.length;

  const criticalUpdates = updates.filter(
    (update) => update.type === "critical"
  ).length;

  return (
    <div className="bg-[#0f1623] border border-[#1e2d45] rounded-2xl p-5 flex flex-col justify-between min-h-[160px]">

      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span>
         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#22d3ee" viewBox="0 0 256 256"><path d="M240,56v64a8,8,0,0,1-16,0V75.31l-82.34,82.35a8,8,0,0,1-11.32,0L96,123.31,29.66,189.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0L136,140.69,212.69,64H168a8,8,0,0,1,0-16h64A8,8,0,0,1,240,56Z"></path></svg>
        </span>
        <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
          Insights
        </p>
      </div>

      {/* Stats */}
      <div className="space-y-4 flex-1">
        {/* Total updates */}
        <div>
          <p className="text-white font-extrabold text-4xl leading-none">{totalUpdates}</p>
          <p className="text-slate-400 text-s mt-1">Total system updates</p>
        </div>

        {/* Critical updates */}
        <div>
          <p className="text-red-400 font-extrabold text-4xl leading-none">{criticalUpdates}</p>
          <p className="text-slate-400 text-s mt-1">Critical issue pending</p>
        </div>
      </div>


    </div>
  );
};

export default InsightsCard;