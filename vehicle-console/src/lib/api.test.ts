import { describe, it, expect, vi } from "vitest";
import { scheduleUpdate } from "./api";

describe("scheduleUpdate", () => {
  it("should return data on success", async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ message: "success" }),
      })
    ) as any;

    const result = await scheduleUpdate("2026-04-01");

    expect(result).toEqual({ message: "success" });
  });

  it("should throw error on failure", async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({ ok: false })
    ) as any;

    await expect(scheduleUpdate("2026")).rejects.toThrow();
  });
});