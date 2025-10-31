"use server";

import mammoth from "mammoth";
import { PDFParse, TextResult } from "pdf-parse";
// Import pdf-parse at module level for proper CommonJS handling

export const extractResumeText = async (
  formData: FormData
): Promise<{ text?: string; error?: string }> => {
  try {
    const file = formData.get("file") as File;

    if (!file) {
      return { error: "No file provided" };
    }

    const fileName = file.name.toLowerCase();
    let text = "";

    const parser = new PDFParse({
      url: URL.createObjectURL(file),
    });

    if (fileName.endsWith(".pdf")) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const data = await parser.getText();
      text = data.text;
    } else if (fileName.endsWith(".docx")) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const data = await mammoth.extractRawText({ buffer });
      text = data.value;
    } else {
      return { error: "Unsupported file format. Please upload PDF or DOCX." };
    }
    console.log(text);
    if (!text || text.trim().length < 50) {
      return {
        error:
          "Could not extract enough text from file. Please ensure the file is not corrupted.",
      };
    }

    return { text };
  } catch (error) {
    console.error("File extraction error:", error);
    return {
      error:
        error instanceof Error
          ? error.message
          : "Failed to extract text from file",
    };
  }
};
