import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tabs, type TabDefinition } from "./Tabs";

const tabs: TabDefinition[] = [
  { id: "overview", label: "Overview", content: "Overview content" },
  { id: "skills", label: "Skills", content: "Skills content" },
  { id: "notes", label: "Notes", content: "Notes content" },
];

function renderTabs() {
  return render(<Tabs tabs={tabs} ariaLabel="Career profile views" />);
}

function getTab(label: string) {
  return screen.getByRole("tab", { name: label });
}

describe("Tabs", () => {
  it("selects the initial tab", () => {
    renderTabs();

    expect(getTab("Overview")).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Overview content")).toBeVisible();
  });

  it("changes the selected tab when clicked", async () => {
    const user = userEvent.setup();
    renderTabs();

    await user.click(getTab("Skills"));

    expect(getTab("Skills")).toHaveAttribute("aria-selected", "true");
    expect(getTab("Overview")).toHaveAttribute("aria-selected", "false");
    expect(screen.getByText("Skills content")).toBeVisible();
  });

  it.each([
    ["ArrowRight", "Skills"],
    ["ArrowLeft", "Notes"],
  ])("uses %s to navigate between tabs", async (key, expectedTab) => {
    const user = userEvent.setup();
    renderTabs();
    getTab("Overview").focus();

    await user.keyboard(`{${key}}`);

    expect(getTab(expectedTab)).toHaveFocus();
    expect(getTab(expectedTab)).toHaveAttribute("aria-selected", "true");
  });

  it("wraps navigation from the last tab to the first and vice versa", async () => {
    const user = userEvent.setup();
    renderTabs();

    getTab("Notes").focus();
    await user.keyboard("{ArrowRight}");
    expect(getTab("Overview")).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(getTab("Notes")).toHaveFocus();
  });

  it("moves to the first tab with Home", async () => {
    const user = userEvent.setup();
    renderTabs();
    getTab("Notes").focus();

    await user.keyboard("{Home}");

    expect(getTab("Overview")).toHaveFocus();
    expect(getTab("Overview")).toHaveAttribute("aria-selected", "true");
  });

  it("moves to the last tab with End", async () => {
    const user = userEvent.setup();
    renderTabs();
    getTab("Overview").focus();

    await user.keyboard("{End}");

    expect(getTab("Notes")).toHaveFocus();
    expect(getTab("Notes")).toHaveAttribute("aria-selected", "true");
  });

  it("associates each tab with its panel through ARIA relationships", () => {
    renderTabs();

    for (const tab of screen.getAllByRole("tab")) {
      const panel = document.getElementById(
        tab.getAttribute("aria-controls") ?? "",
      );

      expect(tab).toHaveAttribute("aria-controls");
      expect(panel).toHaveAttribute("role", "tabpanel");
      expect(panel).toHaveAttribute("aria-labelledby", tab.id);
    }
  });

  it("hides inactive panels", () => {
    renderTabs();

    expect(screen.getByText("Overview content")).not.toHaveAttribute("hidden");
    expect(screen.getByText("Skills content")).toHaveAttribute("hidden");
    expect(screen.getByText("Notes content")).toHaveAttribute("hidden");
  });
});
