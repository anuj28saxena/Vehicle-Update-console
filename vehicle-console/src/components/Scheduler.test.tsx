
import { render, screen, fireEvent } from "@testing-library/react";
import Scheduler from "./Scheduler";
import { describe , it, expect } from "vitest";
 
describe("Scheduler", () => {
    it("disables button when busy", () => {
        render(<Scheduler status="busy" />);

        const button = screen.getByRole("button", {
            name: /schedule update/i,
        });

    expect(button).toBeDisabled();
    });

    it("shows error when no date selected", () => {
    render(<Scheduler status="active" />);

    const button = screen.getByRole("button", {
        name: /schedule update/i,
    });

    fireEvent.click(button);
    });
});