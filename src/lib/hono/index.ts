import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { hc } from "hono/client";
import { nanoid } from "nanoid";
import { z } from "zod";

import { analyzeResume, chatWithAI } from "../ai";
import { env } from "../env";

const analyzeSchema = z.object({
  resume_text: z.string().min(50, "Resume text is too short"),
  job_description: z.string().optional(),
});

const chatSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string(),
    })
  ),
  context: z.string(),
});

export const app = new Hono()
  .basePath("/api")
  .get("/", (c) => c.text("Hello World"))
  .post("/analyze", zValidator("json", analyzeSchema), async (c) => {
    try {
      const { resume_text, job_description } = c.req.valid("json");
      const result = await analyzeResume(resume_text, job_description);

      return c.json({
        id: nanoid(),
        resume_text,
        job_description,
        ...result,
        created_at: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Analysis error:", error);
      return c.json(
        {
          error:
            error instanceof Error ? error.message : "Failed to analyze resume",
        },
        500
      );
    }
  })
  .post("/chat", zValidator("json", chatSchema), async (c) => {
    try {
      const { messages, context } = c.req.valid("json");
      const result = chatWithAI(messages, context);

      return result.toTextStreamResponse();
    } catch (error) {
      console.error("Chat error:", error);
      return c.json(
        {
          error:
            error instanceof Error ? error.message : "Failed to process chat",
        },
        500
      );
    }
  });

export type Client = ReturnType<typeof hc<typeof app>>;

export const hcWithType = (...args: Parameters<typeof hc>): Client =>
  hc<typeof app>(...args);

export const client = hcWithType(`${env.VERCEL_URL}/api`);
