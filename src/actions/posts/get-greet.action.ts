import { defineAction } from "astro:actions";
import { z } from "astro/zod";

export const getGreetAction = defineAction({
  input: z.object({
    name: z.string(),
    age: z.number(),
    isActive: z.boolean(),
  }),
  handler: async ({ age, isActive, name }) => {
    console.log({ age, isActive, name });

    return `Hello, ${name}!`;
  },
});
