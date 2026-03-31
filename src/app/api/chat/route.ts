import { generateText } from "ai";
import { getModel } from "@/lib/ai/providers";
import { SYSTEM_PROMPT } from "@/lib/ai/schema";
import type { Provider } from "@/lib/ai/providers";

const DRILLDOWN_PROMPT = `You are a data analyst. Answer concisely in 2-3 sentences about the specific data point the user is asking about. Be insightful and specific. Return plain text only, no JSON, no markdown formatting.`;

export async function POST(req: Request) {
  const { prompt, apiKey, provider, canvasContext, mode } = await req.json();

  if (!apiKey) {
    return Response.json({ error: "API key required" }, { status: 400 });
  }

  try {
    const model = getModel(provider as Provider, apiKey);

    // Drill-down mode: return plain text answer
    if (mode === "drilldown") {
      const { text } = await generateText({
        model,
        system: DRILLDOWN_PROMPT,
        prompt,
      });
      return Response.json({ answer: text.trim() });
    }

    // Normal mode: return structured JSON component
    const contextPart = canvasContext
      ? `\n\nCurrent canvas items for context:\n${canvasContext}`
      : "";

    const { text } = await generateText({
      model,
      system: SYSTEM_PROMPT + contextPart,
      prompt,
    });

    // Parse the JSON response - handle potential markdown code fences
    let cleaned = text.trim();
    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const parsed = JSON.parse(cleaned);
    return Response.json(parsed);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    // If JSON parsing failed, return as text_card
    if (message.includes("JSON")) {
      return Response.json({
        component_type: "text_card",
        title: "Response",
        data: { content: "Sorry, I had trouble formatting that response. Please try again." },
      });
    }
    return Response.json({ error: message }, { status: 500 });
  }
}
