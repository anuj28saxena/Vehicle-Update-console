

type Props = {
  status: "active" | "busy" | "error";
};

const StatusCard = ({ status }: Props) => {
  const getStatusStyles = () => {
    if (status === "active") {
      return {
        dot: "bg-green-400",
        dotGlow: "shadow-[0_0_8px_2px_rgba(74,222,128,0.6)]",
        text: "text-green-400",
        label: "Active",
        diagnostic: "Diagnostic Code: OK",
        cardBorder: "border-[#1e2d45]",
        warningBg: "bg-green-500/10 border-green-500/30",
        warningIcon: "text-green-400",
        trafficLights: ["bg-red-700", "bg-yellow-700", "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"],
      };
    }

    if (status === "busy") {
      return {
        dot: "bg-yellow-400",
        dotGlow: "shadow-[0_0_8px_2px_rgba(250,204,21,0.6)]",
        text: "text-yellow-400",
        label: "Busy",
        diagnostic: "Diagnostic Code: BUSY",
        cardBorder: "border-yellow-900/40",
        warningBg: "bg-yellow-500/10 border-yellow-500/30",
        warningIcon: "text-yellow-400",
        trafficLights: ["bg-red-700", "bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]", "bg-green-700"],
      };
    }

    if (status === "error") {
      return {
        dot: "bg-red-400",
        dotGlow: "shadow-[0_0_8px_2px_rgba(248,113,113,0.6)]",
        text: "text-red-400",
        label: "Error",
        diagnostic: "Diagnostic Code: P0A1B",
        cardBorder: "border-red-900/40",
        warningBg: "bg-red-500/10 border-red-500/30",
        warningIcon: "text-red-400",
        trafficLights: ["bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.8)]", "bg-yellow-700", "bg-green-700"],
      };
    }

    return {
      dot: "bg-gray-400",
      dotGlow: "",
      text: "text-gray-400",
      label: "Unknown",
      diagnostic: "Diagnostic Code: N/A",
      cardBorder: "border-[#1e2d45]",
      warningBg: "bg-slate-500/10 border-slate-500/30",
      warningIcon: "text-slate-400",
      trafficLights: ["bg-slate-600", "bg-slate-600", "bg-slate-600"],
    };
  };

  const s = getStatusStyles();

  return (
    <div aria-label={`Service status is ${status}`} className={`relative bg-[#0f1623] border ${s.cardBorder} rounded-2xl p-5 overflow-hidden`}>

      {/* Traffic light — top right */}
      <div className="absolute top-4 right-4 flex flex-col items-center gap-1.5 bg-[#0a1120] border border-[#1e2d45] rounded-full px-2 py-3">
        {s.trafficLights.map((cls, i) => (
          <span key={i} className={`w-3 h-3 rounded-full ${cls}`} />
        ))}
      </div>

      <div className="flex flex-col justify-between h-full ">

      {/* Label */}
            <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
              Vehicle Health
            </p>
            <h3 className="text-white font-bold text-base mb-6">Service Status</h3>

            {/* Status value */}
            <p className={`text-4xl font-extrabold tracking-tight ${s.text} mb-1`}>
              {s.label}
            </p>
            <p className="text-slate-500 text-s">{s.diagnostic}</p>

            {/* Busy pulse */}
            {status === "busy" && (
              <p className="text-yellow-400 text-s mt-3 animate-pulse">
                Retrying... Service is busy
              </p>
            )}

            {/* Error reconnect */}
            {status === "error" && (
              <p className="text-red-400 text-s mt-3">
                Connection lost. Trying to reconnect...
              </p>
            )}
            
      </div>
          

      {/* Warning icon — bottom right */}
    
      {status === "error" && (
        <div className={`absolute bottom-4 right-4 w-8 h-8 rounded-lg border ${s.warningBg} flex items-center justify-center`}>
          <svg className={`w-4 h-4 ${s.warningIcon}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
        </div>
      )}

    </div>
  );
};

export default StatusCard;