import type { UIMessage } from "ai";

/** The props of a chat message with one text. */
export function message(text: string, role: UIMessage["role"] = "assistant") {
  return { id: text, role, parts: [{ type: "text" as const, text }] };
}
