
import { useEffect, useState } from "react";
import { getMonitoring } from "../../lib/api";
import type { Update } from "./updates.types";

export const useMonitoring = () => {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [status, setStatus] = useState<"active" | "busy" | "error">("active");

  const fetchData = async () => {
    try {
      const data = await getMonitoring();

      setUpdates(data.updates);
      setStatus(data.status);
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 4000);

    return () => clearInterval(interval);
  }, []);

  return { updates, status };
};