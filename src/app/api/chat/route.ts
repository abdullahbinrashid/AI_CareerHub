import { convertToModelMessages, safeValidateUIMessages, streamText } from "ai";
import {
  careerAssistantSystemPrompt,
  getCareerAssistantModel,
} from "@/lib/ai/config";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (
    body === null ||
    typeof body !== "object" ||
    !("messages" in body) ||
    !Array.isArray(body.messages) ||
    body.messages.length === 0
  ) {
    return Response.json(
      { error: "Request body must include a non-empty messages array." },
      { status: 400 },
    );
  }

  try {
    const validation = await safeValidateUIMessages({
      messages: body.messages,
    });

    if (!validation.success) {
      return Response.json(
        { error: "Messages contain an invalid format." },
        { status: 400 },
      );
    }

    const messages = await convertToModelMessages(validation.data);
    const result = streamText({
      model: getCareerAssistantModel(),
      system: careerAssistantSystemPrompt,
      messages,
    });

    return result.toUIMessageStreamResponse();
  } catch {
    return Response.json(
      { error: "Unable to process the chat request." },
      { status: 500 },
    );
  }
}
