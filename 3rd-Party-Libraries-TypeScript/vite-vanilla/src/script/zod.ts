import { z } from "zod";

export default async function Zod() {
  const res = await fetch("/src/json/index.json");
  const content = await res.json();
  const dataSchema = z.object({
    title: z.string(),
    id: z
      .string()
      .regex(/^\d+$/)
      .transform((val) => parseInt(val, 10)),
    values: z.array(z.union([z.string(), z.number()])),
  });

  type Data = z.infer<typeof dataSchema>;
  return dataSchema.parse(content) satisfies Data;
}
