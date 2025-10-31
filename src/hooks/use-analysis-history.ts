"use client";

import { useEffect, useState } from "react";

import type {
  AnalysisWithChats,
  ChatMessage,
  ResumeAnalysis,
} from "@/types/resume";

const STORAGE_KEY = "resume_analysis_history";

export const useAnalysisHistory = () => {
  const [history, setHistory] = useState<AnalysisWithChats[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AnalysisWithChats[];
        setHistory(parsed);
      }
    } catch (error) {
      console.error("Error loading history:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveAnalysis = (analysis: ResumeAnalysis) => {
    try {
      const newAnalysis: AnalysisWithChats = {
        ...analysis,
        chats: [],
      };
      const updated = [newAnalysis, ...history];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHistory(updated);
      return newAnalysis;
    } catch (error) {
      console.error("Error saving analysis:", error);
      throw error;
    }
  };

  const getAnalysis = (id: string): AnalysisWithChats | undefined => {
    return history.find((item) => item.id === id);
  };

  const deleteAnalysis = (id: string) => {
    try {
      const updated = history.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHistory(updated);
    } catch (error) {
      console.error("Error deleting analysis:", error);
      throw error;
    }
  };

  const clearHistory = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setHistory([]);
    } catch (error) {
      console.error("Error clearing history:", error);
      throw error;
    }
  };

  const saveChatMessage = (analysisId: string, message: ChatMessage) => {
    try {
      const updated = history.map((item) => {
        if (item.id === analysisId) {
          return {
            ...item,
            chats: [...item.chats, message],
          };
        }
        return item;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHistory(updated);
    } catch (error) {
      console.error("Error saving chat message:", error);
      throw error;
    }
  };

  const getChatHistory = (analysisId: string): ChatMessage[] => {
    const analysis = getAnalysis(analysisId);
    return analysis?.chats ?? [];
  };

  const clearChatHistory = (analysisId: string) => {
    try {
      const updated = history.map((item) => {
        if (item.id === analysisId) {
          return {
            ...item,
            chats: [],
          };
        }
        return item;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setHistory(updated);
    } catch (error) {
      console.error("Error clearing chat history:", error);
      throw error;
    }
  };

  return {
    history,
    isLoading,
    saveAnalysis,
    getAnalysis,
    deleteAnalysis,
    clearHistory,
    saveChatMessage,
    getChatHistory,
    clearChatHistory,
  };
};

