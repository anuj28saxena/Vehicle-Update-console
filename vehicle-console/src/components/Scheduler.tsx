
import { useState } from "react";
import toast from "react-hot-toast";
import { scheduleUpdate } from "../lib/api"; 

type Props = {
  status: "active" | "busy" | "error";
};

const Scheduler = ({ status }: Props) => {
  const [dateTime, setDateTime] = useState("");
  const [loading, setLoading] = useState(false); 

  const handleSchedule = async () => {
    if (!dateTime) {
      toast.error("Select date & time");
      return;
    }

    if (new Date(dateTime).getTime() <= Date.now()) {
      toast.error("Selected date & time is in the past");
      setDateTime("");
      return;
    }

    if (status === "busy") {
      toast.error("Service is busy");
      return;
    }

    try {
      setLoading(true);

      await scheduleUpdate(dateTime);

      toast.success("Update scheduled!");
      setDateTime(""); 
    } catch (err) {
      toast.error("Service is busy. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const date = dateTime ? dateTime.split("T")[0] : "";
  const time = dateTime ? dateTime.split("T")[1] : "";

  return (
    <div className="bg-[#0f1623] border border-[#1e2d45] rounded-2xl px-6 py-5 w-full shadow-xl">
      
      {/* Header */}
      <div className="flex items-start gap-3 mb-5">
        <div className="mt-0.5 text-cyan-400">
          <svg
            className="w-5 h-5 animate-spin-slow"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <div>
          <h3 className="text-white font-semibold text-base leading-tight">
            Schedule Update
          </h3>
        </div>
      </div>

      {/* Hidden datetime */}
      <input
        type="datetime-local"
        value={dateTime}
        onChange={(e) => setDateTime(e.target.value)}
        className="sr-only"
        
      />

      <div className="flex flex-col gap-5">

        {/* Date */}
        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold tracking-widest text-slate-500">
            Preferred Date
          </label>

          <input
            type="date"
            aria-label="Select update date"
            value={date}
            onChange={(e) => {
              const newDate = e.target.value;
              setDateTime(newDate + (time ? `T${time}` : "T00:00"));
            }}
            className="bg-[#161f2e] border border-[#243044] rounded-lg px-3 py-2.5 text-slate-300"
          />
        </div>

        {/* Time */}
        <div className="flex flex-col gap-1">
          <label className="text-[12px] font-semibold tracking-widest text-slate-500">
            Preferred Time
          </label>

          <input
            type="time"
            value={time}
            aria-label="Select update time"
            onChange={(e) => {
              const newTime = e.target.value;
              setDateTime(
                (date || new Date().toISOString().split("T")[0]) +
                  `T${newTime}`
              );
            }}
            className="bg-[#161f2e] border border-[#243044] rounded-lg px-3 py-2.5 text-slate-300"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => setDateTime("")}
            className="text-slate-400 text-sm hover:text-white"
          >
            Discard
          </button>

          <button
            onClick={handleSchedule}
            disabled={status === "busy" || loading}
            className="bg-cyan-400 text-slate-900 font-semibold px-5 py-2.5 rounded-full disabled:opacity-40"
          >
            {loading ? "Scheduling..." : "Schedule Update"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Scheduler;