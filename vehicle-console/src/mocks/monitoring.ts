import { mockUpdates } from "./data";
import type { MonitoringData } from "../Features/updates/updates.types";

export const fetchMonitoring = async (): Promise<MonitoringData> => {
  await new Promise((res) => setTimeout(res, 800));

  const random = Math.random();

  let status: "active" | "busy" | "error" = "active";

  if (random > 0.85) status = "error";
  else if (random > 0.8) status = "busy";

  return {
    status,
    updates: mockUpdates,
  };
};