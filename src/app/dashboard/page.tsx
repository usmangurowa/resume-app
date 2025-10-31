"use client";

import { useState } from "react";

import { AnalysisChat } from "@/components/analysis-chat";
import { AnalysisResults } from "@/components/analysis-results";
import { AnalysisSidebarContent } from "@/components/analysis-sidebar-content";
import { AppSidebar } from "@/components/app-sidebar";
import { ResumeUpload } from "@/components/resume-upload";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset } from "@/components/ui/sidebar";
import { useAnalysisHistory } from "@/hooks/use-analysis-history";
import type {
  AnalysisWithChats,
  ChatMessage,
  ResumeAnalysis,
} from "@/types/resume";

const Page = () => {
  const [currentAnalysis, setCurrentAnalysis] =
    useState<AnalysisWithChats | null>(null);
  const [showChat, setShowChat] = useState(false);
  const { saveAnalysis, saveChatMessage } = useAnalysisHistory();

  const handleAnalysisComplete = (analysis: ResumeAnalysis) => {
    const savedAnalysis = saveAnalysis(analysis);
    setCurrentAnalysis(savedAnalysis);
    setShowChat(false);
  };

  const handleSelectAnalysis = (analysis: AnalysisWithChats) => {
    setCurrentAnalysis(analysis);
    setShowChat(false);
  };

  const handleNewAnalysis = () => {
    setCurrentAnalysis(null);
    setShowChat(false);
  };

  const handleMessageSaved = (message: ChatMessage) => {
    if (currentAnalysis) {
      saveChatMessage(currentAnalysis.id, message);
    }
  };

  return (
    <>
      <AppSidebar variant="inset">
        <AnalysisSidebarContent
          currentAnalysisId={currentAnalysis?.id}
          onSelectAnalysis={handleSelectAnalysis}
          onNewAnalysis={handleNewAnalysis}
        />
      </AppSidebar>
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                {!currentAnalysis ? (
                  <ResumeUpload onAnalysisComplete={handleAnalysisComplete} />
                ) : (
                  <>
                    <AnalysisResults
                      analysis={currentAnalysis}
                      onStartChat={() => setShowChat(true)}
                    />
                    {showChat && (
                      <div className="mt-6">
                        <AnalysisChat
                          analysis={currentAnalysis}
                          onClose={() => setShowChat(false)}
                          onMessageSaved={handleMessageSaved}
                          initialMessages={currentAnalysis.chats}
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </>
  );
};

export default Page;
