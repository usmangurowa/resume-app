"use server";

import mammoth from "mammoth";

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

    if (fileName.endsWith(".pdf")) {
      // PDF extraction is now handled client-side
      return { error: "PDF extraction should be done client-side" };
    } else if (fileName.endsWith(".docx")) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const data = await mammoth.extractRawText({ buffer });
      text = data.value;
    } else {
      return { error: "Unsupported file format. Please upload PDF or DOCX." };
    }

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
