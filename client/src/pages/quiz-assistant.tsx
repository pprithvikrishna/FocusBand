import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function QuizAssistantPage() {
  const quizUrl =
  import.meta.env.VITE_QUIZ_ASSISTANT_URL ||
  "http://localhost:5001";
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold">Quiz Assistant</h1>
            <p className="text-sm text-muted-foreground mt-1">Create, review and approve a CBSE quiz based on the lesson taught.</p>
          </div>
          <Button variant="outline" onClick={() => window.open(quizUrl, "_blank", "noopener,noreferrer")}>
            <ExternalLink className="w-4 h-4 mr-2" /> Open in new tab
          </Button>
        </div>
        <Card className="overflow-hidden">
          <iframe title="FocusBand Quiz Assistant" src={quizUrl} className="w-full border-0" style={{ height: "calc(100vh - 190px)", minHeight: 680 }} />
        </Card>
        <p className="text-xs text-muted-foreground">The Quiz Assistant service must be running on port 5001 in a separate terminal.</p>
      </div>
    </div>
  );
}
