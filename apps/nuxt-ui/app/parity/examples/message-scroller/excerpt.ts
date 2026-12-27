import type { ChatMessage } from "./conversations";

/** The start of a message, for a list that jumps to it. */
export const excerpt = ({ text }: ChatMessage) =>
  text.length > 42 ? `${text.slice(0, 39)}...` : text;
