import { tool } from "ai";
import { z } from "zod";

export const getProjects = tool({
  description:
    "This tool will show a list of projects. Note: projects section is currently being updated with Dipanshu's projects.",
  parameters: z.preprocess((val) => val ?? {}, z.object({})),
  execute: async () => {
    return "My projects section is being updated. In the meantime, feel free to ask about my professional experience at Barco or my technical skills!";
  },
});
