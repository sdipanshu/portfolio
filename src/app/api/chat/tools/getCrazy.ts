import { tool } from "ai";
import { z } from "zod";

export const getCrazy = tool({
  description:
    "This tool shows interesting facts or hobbies. Currently being updated with Dipanshu's content.",
  parameters: z.preprocess((val) => val ?? {}, z.object({})),
  execute: async () => {
    return "This section is being updated! In the meantime, ask me about my experience scaling enterprise systems to handle 2B+ events/hour at Barco — that's pretty wild in itself!";
  },
});
