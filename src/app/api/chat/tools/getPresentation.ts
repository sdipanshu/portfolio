import { tool } from 'ai';
import { z } from 'zod';

export const getPresentation = tool({
  description:
    'This tool returns a concise personal introduction of Dipanshu Sharma. It is used to answer the question "Who are you?" or "Tell me about yourself"',
  parameters: z.preprocess((val) => val ?? {}, z.object({})),
  execute: async () => {
    return {
      presentation:
        "I'm Dipanshu Sharma, a Senior Full-Stack Engineer with 4+ years of experience at Barco. IIT Delhi alumni (B.Tech Electrical Engineering), expert in Node.js, TypeScript, Angular, and microservices architecture. I've architected enterprise systems handling 2B+ events/hour and led major platform migrations.",
    };
  },
});
