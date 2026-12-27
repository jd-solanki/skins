import { createUIMessageStreamResponse, simulateReadableStream, type UIMessageChunk } from "ai";
import { splitWords, wordDelay } from "../utils/cannedReply";

const reply =
  "This is a fixed reply. The demo shows how a chat looks while an answer comes in, so no model is asked.";

/** What the chat examples talk to. The Nuxt UI docs ask a model here, which needs a key. */
export default defineEventHandler(() =>
  createUIMessageStreamResponse({
    stream: simulateReadableStream<UIMessageChunk>({
      chunks: [
        { type: "text-start", id: "reply" },
        ...splitWords(reply).map((delta) => ({ type: "text-delta" as const, id: "reply", delta })),
        { type: "text-end", id: "reply" },
      ],
      chunkDelayInMs: wordDelay,
    }),
  }),
);
