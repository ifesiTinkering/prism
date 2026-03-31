import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";

export type Provider = "openai" | "anthropic";

export function getModel(provider: Provider, apiKey: string) {
  if (provider === "openai") {
    const openai = createOpenAI({ apiKey });
    return openai("gpt-4o-mini");
  } else {
    const anthropic = createAnthropic({ apiKey });
    return anthropic("claude-sonnet-4-20250514");
  }
}
