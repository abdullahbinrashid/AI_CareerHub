import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Disclosure } from "./Disclosure";

describe("Disclosure", () => {
  it("starts collapsed by default", () => {
    render(
      <Disclosure title="What makes a good opportunity?">
        Look for a clear problem and a thoughtful team.
      </Disclosure>,
    );

    const trigger = screen.getByRole("button", {
      name: "What makes a good opportunity?",
    });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByText("Look for a clear problem and a thoughtful team."),
    ).toHaveAttribute("hidden");
  });

  it("starts expanded when defaultOpen is true", () => {
    render(
      <Disclosure title="What makes a good opportunity?" defaultOpen>
        Look for a clear problem and a thoughtful team.
      </Disclosure>,
    );

    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText("Look for a clear problem and a thoughtful team."),
    ).not.toHaveAttribute("hidden");
  });

  it("expands and collapses content when the trigger is clicked", async () => {
    const user = userEvent.setup();
    render(
      <Disclosure title="What makes a good opportunity?">
        Look for a clear problem and a thoughtful team.
      </Disclosure>,
    );
    const trigger = screen.getByRole("button");
    const content = screen.getByText(
      "Look for a clear problem and a thoughtful team.",
    );

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(content).not.toHaveAttribute("hidden");

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(content).toHaveAttribute("hidden");
  });

  it("points aria-controls to the controlled content", () => {
    render(
      <Disclosure title="What makes a good opportunity?">
        Look for a clear problem and a thoughtful team.
      </Disclosure>,
    );
    const trigger = screen.getByRole("button");
    const content = screen.getByText(
      "Look for a clear problem and a thoughtful team.",
    );

    expect(trigger).toHaveAttribute("aria-controls", content.id);
  });

  it.each(["{Enter}", " "])(
    "toggles through native keyboard activation with %s",
    async (key) => {
      const user = userEvent.setup();
      render(
        <Disclosure title="What makes a good opportunity?">
          Look for a clear problem and a thoughtful team.
        </Disclosure>,
      );
      const trigger = screen.getByRole("button");

      trigger.focus();
      await user.keyboard(key);

      expect(trigger).toHaveAttribute("aria-expanded", "true");
    },
  );
});
