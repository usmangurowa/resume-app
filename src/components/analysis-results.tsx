"use client";

import {
  IconAlertCircle,
  IconBulb,
  IconCircleCheck,
  IconMessageCircle,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";

import type { ResumeAnalysis } from "@/types/resume";

import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Progress } from "./ui/progress";

interface AnalysisResultsProps {
  analysis: ResumeAnalysis;
  onStartChat: () => void;
}

export const AnalysisResults = ({
  analysis,
  onStartChat,
}: AnalysisResultsProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Needs Improvement";
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Resume Analysis Results</CardTitle>
            <CardDescription>
              AI-powered comprehensive evaluation of your resume
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Score</span>
                <span
                  className={`text-2xl font-bold ${getScoreColor(analysis.score)}`}
                >
                  {analysis.score}/100
                </span>
              </div>
              <Progress value={analysis.score} className="h-3" />
              <div className="flex items-center justify-between">
                <Badge
                  variant={analysis.score >= 60 ? "default" : "destructive"}
                >
                  {getScoreLabel(analysis.score)}
                </Badge>
                <Button onClick={onStartChat} variant="outline" size="sm">
                  <IconMessageCircle className="mr-2 size-4" />
                  Chat with AI
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <IconCircleCheck className="size-5 text-green-500" />
              <CardTitle>Strengths</CardTitle>
            </div>
            <CardDescription>What your resume does well</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {analysis.strengths.map((strength, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex gap-3"
                >
                  <span className="mt-1.5 flex size-2 shrink-0 rounded-full bg-green-500" />
                  <div className="flex-1 space-y-1">
                    <div className="prose prose-sm dark:prose-invert">
                      <ReactMarkdown>{strength}</ReactMarkdown>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <IconAlertCircle className="size-5 text-orange-500" />
              <CardTitle>Areas for Improvement</CardTitle>
            </div>
            <CardDescription>What could be enhanced</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {analysis.weaknesses.map((weakness, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex gap-3"
                >
                  <span className="mt-1.5 flex size-2 shrink-0 rounded-full bg-orange-500" />
                  <div className="flex-1 space-y-1">
                    <div className="prose prose-sm dark:prose-invert">
                      <ReactMarkdown>{weakness}</ReactMarkdown>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <IconBulb className="size-5 text-blue-500" />
              <CardTitle>Recommendations</CardTitle>
            </div>
            <CardDescription>
              Actionable steps to improve your resume
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {analysis.recommendations.map((recommendation, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex gap-3"
                >
                  <span className="mt-1.5 flex size-2 shrink-0 rounded-full bg-blue-500" />
                  <div className="flex-1 space-y-1">
                    <div className="prose prose-sm dark:prose-invert">
                      <ReactMarkdown>{recommendation}</ReactMarkdown>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
