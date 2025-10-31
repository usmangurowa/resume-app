export interface ResumeAnalysis {
  id: string;
  resume_text: string;
  job_description?: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  created_at: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  analysis_id: string;
  timestamp: string;
}

export interface AnalysisWithChats extends ResumeAnalysis {
  chats: ChatMessage[];
}

