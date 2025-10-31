import {
  IconBrain,
  IconChartBar,
  IconMessageCircle,
  IconRocket,
} from "@tabler/icons-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Home = () => {
  return (
    <div className="container mx-auto flex min-h-screen flex-col">
      <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <IconBrain className="size-6" />
              <span className="hidden font-bold sm:inline-block">
                Resume Analyzer
              </span>
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <nav className="flex items-center space-x-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Get Started</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="container space-y-6 pt-6 pb-8 md:pt-10 md:pb-12 lg:py-32">
          <div className="mx-auto flex max-w-[64rem] flex-col items-center gap-4 text-center">
            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
              AI-Powered Resume Analysis for Your Career Success
            </h1>
            <p className="text-muted-foreground max-w-[42rem] leading-normal sm:text-xl sm:leading-8">
              Upload your resume and get instant, data-driven feedback powered
              by advanced AI. Improve your chances of landing your dream job
              with actionable insights.
            </p>
            <div className="space-x-4">
              <Button size="lg" asChild>
                <Link href="/register">Start Analyzing</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container space-y-6 py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
              Features
            </h2>
            <p className="text-muted-foreground max-w-[85%] leading-normal sm:text-lg sm:leading-7">
              Everything you need to optimize your resume and stand out from the
              competition
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <Card>
              <CardHeader>
                <IconChartBar className="mb-2 size-8" />
                <CardTitle>Smart Scoring</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get an objective 0-100 score based on structure, content
                  quality, and ATS compatibility
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <IconBrain className="mb-2 size-8" />
                <CardTitle>AI Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Powered by Gemini AI to provide detailed feedback on
                  strengths, weaknesses, and improvements
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <IconMessageCircle className="mb-2 size-8" />
                <CardTitle>Chat Advisor</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Ask questions and get personalized guidance from our AI career
                  advisor
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <IconRocket className="mb-2 size-8" />
                <CardTitle>Job Matching</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Upload job descriptions to see how well your resume aligns
                  with specific positions
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <IconChartBar className="mb-2 size-8" />
                <CardTitle>History Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Keep track of all your analyses and see your progress over
                  time
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <IconBrain className="mb-2 size-8" />
                <CardTitle>Actionable Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Receive specific, actionable recommendations to improve your
                  resume immediately
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="container py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
              Ready to Improve Your Resume?
            </h2>
            <p className="text-muted-foreground max-w-[85%] leading-normal sm:text-lg sm:leading-7">
              Join thousands of job seekers who have improved their resumes with
              AI-powered insights
            </p>
            <Button size="lg" asChild>
              <Link href="/register">Get Started for Free</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-6 md:py-0">
        <div className="container flex h-14 items-center justify-between">
          <p className="text-muted-foreground text-sm">
            Built with Next.js, Gemini AI, and Supabase
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
