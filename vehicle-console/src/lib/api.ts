
import type { MonitoringData } from "../Features/updates/updates.types";

export const getMonitoring = async (): Promise<MonitoringData> => {
  const res = await fetch("/api/monitoring");

  if (!res.ok) {
    throw new Error("Failed to fetch monitoring data");
  }

  return res.json();
};

export const scheduleUpdate = async (date: string) => {
  const res = await fetch("/api/schedule", {
    method: "POST",
    body: JSON.stringify({ date }),
  });

  if (!res.ok) {
    throw new Error("Service busy");
  }

  return res.json();
};