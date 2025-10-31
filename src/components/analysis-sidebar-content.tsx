"use client";

import { IconFileAnalytics, IconPlus, IconTrash } from "@tabler/icons-react";
import { format } from "date-fns";

import { useAnalysisHistory } from "@/hooks/use-analysis-history";
import type { AnalysisWithChats } from "@/types/resume";

import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

interface AnalysisSidebarContentProps {
  currentAnalysisId?: string;
  onSelectAnalysis: (analysis: AnalysisWithChats) => void;
  onNewAnalysis: () => void;
}

export const AnalysisSidebarContent = ({
  currentAnalysisId,
  onSelectAnalysis,
  onNewAnalysis,
}: AnalysisSidebarContentProps) => {
  const { history, deleteAnalysis } = useAnalysisHistory();

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <Button onClick={onNewAnalysis} className="w-full" size="sm">
          <IconPlus className="mr-2 size-4" />
          New Analysis
        </Button>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-2">
        <div className="space-y-2 py-4">
          {history.length === 0 ? (
            <div className="px-2 py-8 text-center">
              <IconFileAnalytics className="text-muted-foreground mx-auto mb-2 size-8" />
              <p className="text-muted-foreground text-sm">No analyses yet</p>
            </div>
          ) : (
            history.map((analysis) => (
              <div
                key={analysis.id}
                className={`group hover:bg-accent relative rounded-lg border p-3 transition-colors ${
                  currentAnalysisId === analysis.id ? "bg-accent" : ""
                }`}
              >
                <button
                  onClick={() => onSelectAnalysis(analysis)}
                  className="w-full text-left"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span
                      className={`text-lg font-bold ${getScoreColor(analysis.score)}`}
                    >
                      {analysis.score}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {format(new Date(analysis.created_at), "MMM d, h:mm a")}
                    </span>
                  </div>
                  <p className="text-muted-foreground line-clamp-2 text-xs">
                    {analysis.resume_text.substring(0, 80)}...
                  </p>
                  {analysis.job_description && (
                    <p className="text-primary mt-1 text-xs font-medium">
                      With job match
                    </p>
                  )}
                  {analysis.chats.length > 0 && (
                    <p className="text-muted-foreground mt-1 text-xs">
                      {analysis.chats.length} chat messages
                    </p>
                  )}
                </button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 size-6 opacity-0 transition-opacity group-hover:opacity-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteAnalysis(analysis.id);
                  }}
                >
                  <IconTrash className="size-3" />
                </Button>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
};

