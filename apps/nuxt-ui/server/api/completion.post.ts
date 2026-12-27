import { createTextStreamResponse, simulateReadableStream } from "ai";
import { splitWords, wordDelay } from "../utils/cannedReply";

/** What the editor's completion example asks. The Nuxt UI docs ask a model here, which needs a key. */
export default defineEventHandler(() =>
  createTextStreamResponse({
    stream: simulateReadableStream({
      chunks: splitWords(" and this sentence is a fixed completion."),
      chunkDelayInMs: wordDelay,
    }),
  }),
);
