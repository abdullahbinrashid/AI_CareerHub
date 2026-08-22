import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const aiMocks = vi.hoisted(() => ({
  safeValidateUIMessages: vi.fn(),
  convertToModelMessages: vi.fn(),
  streamText: vi.fn(),
  getCareerAssistantModel: vi.fn(),
}));

vi.mock("ai", () => ({
  safeValidateUIMessages: aiMocks.safeValidateUIMessages,
  convertToModelMessages: aiMocks.convertToModelMessages,
  streamText: aiMocks.streamText,
}));

vi.mock("@/lib/ai/config", () => ({
  careerAssistantSystemPrompt: "Test system prompt",
  getCareerAssistantModel: aiMocks.getCareerAssistantModel,
}));

const validMessage = {
  id: "message-1",
  role: "user",
  parts: [{ type: "text", text: "Help me prepare for an interview." }],
};

function requestWithBody(body: string) {
  return new Request("http://localhost/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
  });
}

function requestWithMessages(messages: unknown[]) {
  return requestWithBody(JSON.stringify({ messages }));
}

beforeEach(() => {
  aiMocks.safeValidateUIMessages.mockReset();
  aiMocks.convertToModelMessages.mockReset();
  aiMocks.streamText.mockReset();
  aiMocks.getCareerAssistantModel.mockReset();

  aiMocks.safeValidateUIMessages.mockResolvedValue({
    success: true,
    data: [validMessage],
  });
  aiMocks.convertToModelMessages.mockResolvedValue([
    { role: "user", content: "Help me prepare for an interview." },
  ]);
  aiMocks.getCareerAssistantModel.mockReturnValue({ modelId: "test-model" });
  aiMocks.streamText.mockReturnValue({
    toUIMessageStreamResponse: () =>
      new Response("data: test-stream\n\n", {
        status: 200,
        headers: { "content-type": "text/event-stream" },
      }),
  });
});

describe("POST /api/chat", () => {
  it("returns 400 for malformed JSON", async () => {
    const response = await POST(requestWithBody("{invalid json"));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "Request body must be valid JSON.",
    });
  });

  it("returns 400 when messages is missing", async () => {
    const response = await POST(
      requestWithBody(JSON.stringify({ prompt: "Hello" })),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "Request body must include a non-empty messages array.",
    });
  });

  it("returns 400 for an empty messages array", async () => {
    const response = await POST(requestWithMessages([]));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "Request body must include a non-empty messages array.",
    });
  });

  it("returns 400 when UI messages are invalid", async () => {
    aiMocks.safeValidateUIMessages.mockResolvedValueOnce({ success: false });

    const response = await POST(requestWithMessages([{ invalid: true }]));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: "Messages contain an invalid format.",
    });
    expect(aiMocks.convertToModelMessages).not.toHaveBeenCalled();
  });

  it("returns the AI SDK streaming response for a valid message history", async () => {
    const response = await POST(requestWithMessages([validMessage]));

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("text/event-stream");
    expect(await response.text()).toContain("data: test-stream");
    expect(aiMocks.safeValidateUIMessages).toHaveBeenCalledWith({
      messages: [validMessage],
    });
    expect(aiMocks.convertToModelMessages).toHaveBeenCalledWith([validMessage]);
    expect(aiMocks.streamText).toHaveBeenCalledWith({
      model: { modelId: "test-model" },
      system: "Test system prompt",
      messages: [
        { role: "user", content: "Help me prepare for an interview." },
      ],
    });
  });

  it("returns a generic 500 without exposing internal failure details", async () => {
    const internalError = "GEMINI_API_KEY=secret-value";
    aiMocks.getCareerAssistantModel.mockImplementationOnce(() => {
      throw new Error(internalError);
    });

    const response = await POST(requestWithMessages([validMessage]));
    const body = await response.json();

    expect(response.status).toBe(500);
    expect(body).toEqual({ error: "Unable to process the chat request." });
    expect(JSON.stringify(body)).not.toContain(internalError);
  });
});
