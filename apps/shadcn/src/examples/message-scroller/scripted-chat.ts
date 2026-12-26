import { useState } from "react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

/** Stands in for the docs' chat helper, which streams a script through the AI SDK. */
export function createChat() {
  const script: ChatMessage[] = [];
  const add = (role: ChatMessage["role"], text: string, id = `message-${script.length + 1}`) => {
    script.push({ id, role, text });
    return chat;
  };
  const chat = {
    user: (text: string, options?: { id: string }) => add("user", text, options?.id),
    assistant: (text: string) => add("assistant", text),
    get: (count = script.length) => script.slice(0, count),
    next: (sent: readonly ChatMessage[]) => script.at(sent.length),
  };
  return chat;
}

/** Opens on the finished transcript. A sent message brings its whole reply along. */
export function useScriptedChat(chat: ReturnType<typeof createChat>) {
  const [messages, setMessages] = useState(() => chat.get());
  const sendMessage = () => setMessages(chat.get(messages.length + 2));
  return { messages, sendMessage, setMessages };
}
