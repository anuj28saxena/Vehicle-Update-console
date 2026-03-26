export type Update = {
  id: number;
  type: "critical" | "normal";
  message: string;
};

export type MonitoringData = {
  status: "active" | "busy" | "error";
  updates: Update[];
};