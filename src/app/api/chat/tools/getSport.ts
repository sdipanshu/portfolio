import { tool } from "ai";
import { z } from "zod";

export const getSports = tool({
  description:
    "This tool shows hobbies and interests. Currently being updated with Dipanshu's content.",
  parameters: z.preprocess((val) => val ?? {}, z.object({})),
  execute: async () => {
    return "This section is being updated! Feel free to ask about my skills or work experience instead.";
  },
});
