"use client";

import {
  IconFileTypePdf,
  IconFileWord,
  IconUpload,
  IconX,
} from "@tabler/icons-react";
import { useState } from "react";
import { pdfjs } from "react-pdf";
import { toast } from "sonner";

import { extractResumeText } from "@/app/actions/extract-resume";
import type { ResumeAnalysis } from "@/types/resume";

// Configure PDF.js worker using unpkg CDN
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Label } from "./ui/label";
import { Spinner } from "./ui/spinner";
import { Textarea } from "./ui/textarea";

interface ResumeUploadProps {
  onAnalysisComplete: (analysis: ResumeAnalysis) => void;
}

export const ResumeUpload = ({ onAnalysisComplete }: ResumeUploadProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (selectedFile: File | null) => {
    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (
      !allowedTypes.includes(selectedFile.type) &&
      !selectedFile.name.toLowerCase().endsWith(".pdf") &&
      !selectedFile.name.toLowerCase().endsWith(".docx")
    ) {
      toast.error("Please upload a PDF or DOCX file");
      return;
    }

    setFile(selectedFile);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileChange(droppedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const extractTextFromPDF = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let fullText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ");
      fullText += pageText + "\n";
    }

    return fullText;
  };

  const extractTextFromDOCX = async (file: File): Promise<string> => {
    // For DOCX, use the server action
    const formData = new FormData();
    formData.append("file", file);

    const result = await extractResumeText(formData);

    if (result.error || !result.text) {
      throw new Error(result.error || "Failed to extract text from DOCX");
    }

    return result.text;
  };

  const handleAnalyze = async () => {
    if (!file) {
      toast.error("Please upload a resume file");
      return;
    }

    setIsAnalyzing(true);
    try {
      // Step 1: Extract text from file (client-side for PDF, server for DOCX)
      let resumeText = "";
      const fileName = file.name.toLowerCase();

      if (fileName.endsWith(".pdf")) {
        resumeText = await extractTextFromPDF(file);
      } else if (fileName.endsWith(".docx")) {
        resumeText = await extractTextFromDOCX(file);
      } else {
        throw new Error("Unsupported file format");
      }
      console.log({ resumeText });

      if (!resumeText || resumeText.trim().length < 50) {
        throw new Error("Could not extract enough text from file");
      }

      // Step 2: Analyze the extracted text
      const analyzeResponse = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resume_text: resumeText,
          job_description: jobDescription || undefined,
        }),
      });

      if (!analyzeResponse.ok) {
        const error = await analyzeResponse.json();
        throw new Error(error.error || "Failed to analyze resume");
      }

      const analysis = (await analyzeResponse.json()) as ResumeAnalysis;
      onAnalysisComplete(analysis);
      toast.success("Resume analyzed successfully!");
    } catch (error) {
      console.error("Analysis error:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to analyze resume"
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Your Resume</CardTitle>
          <CardDescription>
            Upload your resume in PDF or DOCX format for AI-powered analysis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25 hover:border-primary/50"
            }`}
            onClick={() => document.getElementById("file-input")?.click()}
          >
            <input
              id="file-input"
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
              className="hidden"
            />
            {file ? (
              <div className="flex items-center gap-3">
                {file.name.endsWith(".pdf") ? (
                  <IconFileTypePdf className="size-8 text-red-500" />
                ) : (
                  <IconFileWord className="size-8 text-blue-500" />
                )}
                <div className="flex-1">
                  <p className="font-medium">{file.name}</p>
                  <p className="text-muted-foreground text-sm">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                >
                  <IconX className="size-4" />
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-center">
                <IconUpload className="text-muted-foreground size-12" />
                <p className="text-sm font-medium">
                  Drag and drop your resume here, or click to browse
                </p>
                <p className="text-muted-foreground text-xs">
                  PDF or DOCX (Max 10MB)
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="job-description">Job Description (Optional)</Label>
            <Textarea
              id="job-description"
              placeholder="Paste the job description here to get tailored feedback on how well your resume matches..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={6}
              className="resize-none"
            />
          </div>

          <Button
            onClick={handleAnalyze}
            disabled={!file || isAnalyzing}
            className="w-full"
            size="lg"
          >
            {isAnalyzing ? (
              <>
                <Spinner className="mr-2 size-4" />
                Analyzing Resume...
              </>
            ) : (
              "Analyze Resume"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
