
import { http, HttpResponse } from "msw";
import { mockUpdates } from "./data";

export const handlers = [
  http.get("/api/monitoring", async () => {
    console.log("MSW: monitoring");

    await new Promise((res) => setTimeout(res, 800));

    const random = Math.random();

    let status: "active" | "busy" | "error" = "active";

    if (random > 0.8) status = "error";
    else if (random > 0.5) status = "busy";

    return HttpResponse.json({
      status,
      updates: mockUpdates,
    });
  }),

  http.post("/api/schedule", async () => {
    console.log("MSW: schedule");

    await new Promise((res) => setTimeout(res, 500));

    if (Math.random() > 0.5) {
      return HttpResponse.json(
        { message: "Service busy" },
        { status: 503 }
      );
    }

    return HttpResponse.json({ success: true });
  }),
];