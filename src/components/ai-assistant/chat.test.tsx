import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { UIMessage } from "ai";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Chat } from "./chat";

const chatState = vi.hoisted(() => ({
  messages: [] as UIMessage[],
  status: "ready" as string,
  error: undefined as Error | undefined,
  sendMessage: vi.fn(),
  stop: vi.fn(),
}));

vi.mock("ai", () => ({
  DefaultChatTransport: class DefaultChatTransport {
    constructor(public options: { api: string }) {}
  },
}));

vi.mock("@ai-sdk/react", () => ({
  useChat: vi.fn(() => chatState),
}));

function message(
  id: string,
  role: UIMessage["role"],
  textParts: string[],
): UIMessage {
  return {
    id,
    role,
    parts: textParts.map((text) => ({ type: "text", text })),
  } as UIMessage;
}

function renderChat() {
  return render(<Chat />);
}

beforeEach(() => {
  chatState.messages = [];
  chatState.status = "ready";
  chatState.error = undefined;
  chatState.sendMessage.mockReset();
  chatState.stop.mockReset();
});

describe("Chat", () => {
  it("renders the empty state with an input and send control", () => {
    renderChat();

    expect(
      screen.getByRole("heading", { name: "Start with what is next." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "Message the AI Career Assistant" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Send message" }),
    ).toBeInTheDocument();
  });

  it("trims a typed message before sending and clears the input", async () => {
    const user = userEvent.setup();
    renderChat();
    const input = screen.getByRole("textbox", {
      name: "Message the AI Career Assistant",
    });

    await user.type(input, "  Help me prepare  ");
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(chatState.sendMessage).toHaveBeenCalledWith({
      text: "Help me prepare",
    });
    expect(input).toHaveValue("");
  });

  it("does not submit an empty or whitespace-only message", async () => {
    const user = userEvent.setup();
    renderChat();
    const input = screen.getByRole("textbox", {
      name: "Message the AI Career Assistant",
    });
    const sendButton = screen.getByRole("button", { name: "Send message" });

    expect(sendButton).toBeDisabled();
    await user.type(input, "   ");

    expect(sendButton).toBeDisabled();
    await user.click(sendButton);
    expect(chatState.sendMessage).not.toHaveBeenCalled();
  });

  it("sends on Enter but preserves a newline with Shift+Enter", async () => {
    const user = userEvent.setup();
    renderChat();
    const input = screen.getByRole("textbox", {
      name: "Message the AI Career Assistant",
    });

    await user.type(input, "First line");
    await user.keyboard("{Shift>}{Enter}{/Shift}");
    expect(input).toHaveValue("First line\n");
    expect(chatState.sendMessage).not.toHaveBeenCalled();

    await user.type(input, "Second line");
    await user.keyboard("{Enter}");

    expect(chatState.sendMessage).toHaveBeenCalledWith({
      text: "First line\nSecond line",
    });
  });

  it("renders user and assistant messages in conversation order", () => {
    chatState.messages = [
      message("user-1", "user", ["What should I focus on?"]),
      message("assistant-1", "assistant", ["Focus on one concrete next step."]),
      message("user-2", "user", ["That helps, thank you."]),
    ];
    renderChat();

    const conversation = screen.queryByLabelText("Assistant is thinking");
    expect(conversation).not.toBeInTheDocument();
    const liveRegion = screen
      .getByText("What should I focus on?")
      .closest("[aria-live]");

    expect(liveRegion).toHaveTextContent(
      "What should I focus on?Focus on one concrete next step.That helps, thank you.",
    );
    expect(screen.getByText("What should I focus on?")).toBeInTheDocument();
    expect(
      screen.getByText("Focus on one concrete next step."),
    ).toBeInTheDocument();
  });

  it("joins assistant text parts when rendering streamed text", () => {
    chatState.messages = [
      message("assistant-1", "assistant", ["A clear ", "next step."]),
    ];
    renderChat();

    expect(screen.getByText("A clear next step.")).toBeInTheDocument();
  });

  it("shows the thinking state and disables input while submitted", () => {
    chatState.status = "submitted";
    renderChat();

    expect(screen.getByText("Thinking through it...")).toBeInTheDocument();
    expect(screen.getByLabelText("Assistant is thinking")).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: "Message the AI Career Assistant" }),
    ).toBeDisabled();
    expect(screen.getByRole("button", { name: "Stop" })).toBeInTheDocument();
  });

  it("shows Stop during streaming and calls stop when clicked", async () => {
    const user = userEvent.setup();
    chatState.status = "streaming";
    const { rerender } = renderChat();

    const input = screen.getByRole("textbox", {
      name: "Message the AI Career Assistant",
    });
    expect(input).toBeDisabled();
    expect(
      screen.queryByText("Thinking through it..."),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Stop" }));

    expect(chatState.stop).toHaveBeenCalledOnce();

    chatState.status = "ready";
    rerender(<Chat />);
    expect(
      screen.queryByRole("button", { name: "Stop" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Send message" }),
    ).toBeInTheDocument();
  });

  it("renders the existing error message", () => {
    chatState.error = new Error("Network failure");
    renderChat();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Something went wrong while reaching your assistant. Please try again.",
    );
  });

  it("follows new messages to the bottom while the user remains near the bottom", () => {
    chatState.messages = [
      message("assistant-1", "assistant", ["First response."]),
    ];
    const { rerender } = renderChat();
    const liveRegion = screen
      .getByText("First response.")
      .closest("[aria-live]");

    expect(liveRegion).not.toBeNull();
    Object.defineProperties(liveRegion, {
      scrollHeight: { configurable: true, value: 480 },
      clientHeight: { configurable: true, value: 240 },
      scrollTop: { configurable: true, writable: true, value: 0 },
    });

    chatState.messages = [
      message("assistant-1", "assistant", ["First response."]),
      message("assistant-2", "assistant", ["Second response."]),
    ];
    rerender(<Chat />);

    expect(liveRegion).toHaveProperty("scrollTop", 480);
  });
});
