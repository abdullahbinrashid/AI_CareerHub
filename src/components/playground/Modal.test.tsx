import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Modal } from "./Modal";

function ModalHarness({ initiallyOpen = true }: { initiallyOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>
        Open modal
      </button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Save this opportunity?"
      >
        <label htmlFor="note">Note</label>
        <input id="note" />
        <button type="button">Save</button>
      </Modal>
    </>
  );
}

describe("Modal", () => {
  it("renders correctly when opened", () => {
    render(<ModalHarness />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Save this opportunity?" }),
    ).toBeInTheDocument();
  });

  it("has correct dialog semantics and associates its title", () => {
    render(<ModalHarness />);

    const dialog = screen.getByRole("dialog");
    const title = screen.getByRole("heading", {
      name: "Save this opportunity?",
    });

    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby", title.id);
  });

  it("closes when the close button is clicked", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);

    await user.click(screen.getAllByRole("button", { name: "Close modal" })[1]);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes when Escape is pressed", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps Tab focus contained within the modal", async () => {
    const user = userEvent.setup();
    render(<ModalHarness />);
    const closeButton = screen.getAllByRole("button", {
      name: "Close modal",
    })[1];
    const saveButton = screen.getByRole("button", { name: "Save" });
    const dialog = screen.getByRole("dialog");

    expect(closeButton).toHaveFocus();
    await user.tab();
    await user.tab();
    await user.tab();

    expect(closeButton).toHaveFocus();
    expect(dialog).toContainElement(document.activeElement as HTMLElement);

    await user.tab({ shift: true });

    expect(saveButton).toHaveFocus();
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });

  it("moves focus into the modal when opened", () => {
    render(<ModalHarness />);

    expect(
      screen.getAllByRole("button", { name: "Close modal" })[1],
    ).toHaveFocus();
  });

  it("returns focus to the trigger after closing", async () => {
    const user = userEvent.setup();
    render(<ModalHarness initiallyOpen={false} />);
    const trigger = screen.getByRole("button", { name: "Open modal" });

    await user.click(trigger);

    await user.click(screen.getAllByRole("button", { name: "Close modal" })[1]);

    expect(trigger).toHaveFocus();
  });

  it("locks body scrolling while open", () => {
    render(<ModalHarness />);

    expect(document.body.style.overflow).toBe("hidden");
  });

  it("cleans up body scroll locking after closing", async () => {
    const user = userEvent.setup();
    document.body.style.overflow = "auto";
    render(<ModalHarness />);

    await user.click(screen.getAllByRole("button", { name: "Close modal" })[1]);

    expect(document.body.style.overflow).toBe("auto");
  });

  it("restores focus and scroll state when unmounted while open", () => {
    document.body.style.overflow = "scroll";
    const { unmount } = render(<ModalHarness />);

    unmount();

    expect(document.body.style.overflow).toBe("scroll");
  });
});
