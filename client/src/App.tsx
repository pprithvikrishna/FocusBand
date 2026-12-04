import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ActiveSession from "@/pages/active-session";
import Dashboard from "@/pages/dashboard";
import { ThemeToggle } from "@/components/theme-toggle";
import { Brain, LayoutDashboard, Activity, BookOpen, FileText } from "lucide-react";
import QuizAssistantPage from "@/pages/quiz-assistant";
import PerformanceReportPage from "@/pages/performance-report";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ActiveSession} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/quiz-assistant" component={QuizAssistantPage} />
      <Route path="/performance-report" component={PerformanceReportPage} />
      <Route component={ActiveSession} />
    </Switch>
  );
}

const navLinkClass =
  "inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <Link href="/" className="flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <div className="p-2 bg-primary rounded-lg">
                    <Brain className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="font-semibold text-lg text-foreground hidden sm:inline">
                    Attention Analyzer
                  </span>
                </Link>

                <nav aria-label="Main navigation" className="flex items-center gap-2">
                  {/* Use normal browser navigation here. This intentionally reloads the
                      page so Dashboard behaves exactly like opening /dashboard directly. */}
                  <a href="/" className={navLinkClass} data-testid="link-session" aria-label="Go to Session">
                    <Activity className="w-4 h-4 mr-2" />
                    Session
                  </a>
                  <a href="/dashboard" className={navLinkClass} data-testid="link-dashboard" aria-label="Go to Dashboard">
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Dashboard
                  </a>
                  <a href="/quiz-assistant" className={navLinkClass} data-testid="link-quiz-assistant" aria-label="Open Quiz Assistant">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Quiz Assistant
                  </a>
                  <a href="/performance-report" className={navLinkClass} data-testid="link-performance-report" aria-label="Open Performance Report">
                    <FileText className="w-4 h-4 mr-2" />
                    Performance Report
                  </a>
                </nav>
              </div>
              <ThemeToggle />
            </div>
          </header>
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
