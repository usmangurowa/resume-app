import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText, streamText } from "ai";

import { env } from "@/lib/env";

const google = createGoogleGenerativeAI({
  apiKey: env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export interface ResumeAnalysisResult {
  score: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export const analyzeResume = async (
  resumeText: string,
  jobDescription?: string
): Promise<ResumeAnalysisResult> => {
  const prompt = jobDescription
    ? `You are an expert resume analyzer and career coach. Analyze the following resume against the provided job description. Provide a comprehensive evaluation.

Resume:
${resumeText}

Job Description:
${jobDescription}

Please analyze this resume and provide:
1. An overall quality score (0-100)
2. Key strengths (list at least 3-5 strong points)
3. Areas for improvement (list at least 3-5 weaknesses)
4. Specific recommendations to improve the resume (list at least 5-7 actionable items)

Focus on:
- Keyword alignment with the job description
- Structure and formatting
- Content quality and relevance
- Grammar and professionalism
- ATS compatibility
- Achievement quantification

Respond in the following JSON format:
{
  "score": <number 0-100>,
  "strengths": ["strength 1", "strength 2", ...],
  "weaknesses": ["weakness 1", "weakness 2", ...],
  "recommendations": ["recommendation 1", "recommendation 2", ...]
}`
    : `You are an expert resume analyzer and career coach. Analyze the following resume and provide a comprehensive evaluation.

Resume:
${resumeText}

Please analyze this resume and provide:
1. An overall quality score (0-100)
2. Key strengths (list at least 3-5 strong points)
3. Areas for improvement (list at least 3-5 weaknesses)
4. Specific recommendations to improve the resume (list at least 5-7 actionable items)

Focus on:
- Structure and formatting
- Content quality
- Grammar and professionalism
- ATS compatibility
- Achievement quantification
- Industry best practices

Respond in the following JSON format:
{
  "score": <number 0-100>,
  "strengths": ["strength 1", "strength 2", ...],
  "weaknesses": ["weakness 1", "weakness 2", ...],
  "recommendations": ["recommendation 1", "recommendation 2", ...]
}`;

  try {
    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt,
    });

    // Parse the JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to parse AI response");
    }

    const result = JSON.parse(jsonMatch[0]) as ResumeAnalysisResult;
    return result;
  } catch (error) {
    console.error("Error analyzing resume:", error);
    throw new Error("Failed to analyze resume. Please try again.");
  }
};

export const chatWithAI = (
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  context: string
) => {
  // Filter out any messages with empty content
  const validMessages = messages.filter(
    (msg) => msg.content && msg.content.trim().length > 0
  );

  // Ensure we have at least one message
  if (validMessages.length === 0) {
    throw new Error("No valid messages to process");
  }

  const systemMessage = `You are a helpful resume and career advisor. You have already analyzed a resume and provided feedback. 

Context of the analysis:
${context}

Help the user improve their resume by answering their questions, providing specific advice, and clarifying any points from the analysis. Be encouraging, professional, and provide actionable guidance.`;

  return streamText({
    model: google("gemini-2.0-flash-exp"),
    system: systemMessage,
    messages: validMessages,
  });
};
