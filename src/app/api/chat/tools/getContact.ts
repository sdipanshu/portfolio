import { tool } from 'ai';
import { z } from 'zod';

export const getContact = tool({
  description:
    'This tool show my contact informations.',
  parameters: z.preprocess((val) => val ?? {}, z.object({})),
  execute: async () => {
    return "Here is my contact information above. Feel free to reach out — I'd be happy to connect!";
  },
});
