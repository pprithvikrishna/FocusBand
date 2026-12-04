import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Mail, ExternalLink } from "lucide-react";

type QuestionResult = { questionNumber:number; question:string; answer:string; correctAnswer:string; isCorrect:boolean; explanation:string };
type Submission = { submittedAt:string; studentName:string; studentClass:string; rollNumber:string; score:number; totalQuestions:number; percentage:number; questionResults:QuestionResult[] };
type QuizReport = { quizId:string; title:string; grade:string; subject:string; chapter:string; studentEmail:string; createdAt:string; sentAt:string; formUrl:string; spreadsheetUrl:string; totalQuestions:number; submissionCount:number; submissions:Submission[] };

export default function PerformanceReportPage() {
  const [reports,setReports] = useState<QuizReport[]>([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [expanded,setExpanded] = useState<string>("");

  const load = useCallback(async () => {
    setLoading(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/quiz-reports");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load performance reports.");
      setReports(data.reports || []);
    } catch (e:any) { setError(e.message || "Could not load reports."); }
    finally { setLoading(false); }
  },[]);
  useEffect(()=>{ void load(); },[load]);

  async function emailReport(quizId:string) {
    setNotice(""); setError("");
    try {
      const response = await fetch(`/api/quiz-reports/${encodeURIComponent(quizId)}/email`,{method:"POST"});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not email report.");
      setNotice(data.message || "Report email sent.");
    } catch(e:any) { setError(e.message || "Could not email report."); }
  }

  return <div className="min-h-screen bg-background"><div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
    <div className="flex items-center justify-between gap-3"><div><h1 className="text-3xl font-semibold">Performance Report</h1><p className="text-sm text-muted-foreground mt-1">Teacher view of quiz submissions and question-wise performance.</p></div><Button variant="outline" onClick={()=>void load()} disabled={loading}><RefreshCw className="w-4 h-4 mr-2"/>Refresh</Button></div>
    {error && <div role="alert" className="rounded-md border border-destructive p-3 text-sm text-destructive">{error}</div>}
    {notice && <div className="rounded-md border p-3 text-sm">{notice}</div>}
    {loading ? <p className="text-muted-foreground">Loading reports…</p> : reports.length===0 ? <Card className="p-6"><h2 className="font-semibold">No quiz reports yet</h2><p className="text-sm text-muted-foreground mt-1">Create and approve a quiz, then send it to a student. Refresh this page after the student submits the Google Form.</p></Card> : reports.map(report=><Card key={report.quizId} className="p-5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3"><div><h2 className="text-xl font-semibold">{report.title}</h2><p className="text-sm text-muted-foreground">{report.grade} · {report.subject} · {report.chapter}</p><p className="text-xs text-muted-foreground mt-1">Sent to {report.studentEmail} · Created {report.createdAt ? new Date(report.createdAt).toLocaleString() : "—"}</p></div><div className="flex flex-wrap gap-2">{report.formUrl && <Button variant="outline" size="sm" onClick={()=>window.open(report.formUrl,"_blank","noopener,noreferrer")}><ExternalLink className="w-4 h-4 mr-2"/>Open form</Button>}<Button size="sm" onClick={()=>void emailReport(report.quizId)}><Mail className="w-4 h-4 mr-2"/>Email report</Button></div></div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3"><div className="rounded-md bg-muted p-3"><div className="text-xs text-muted-foreground">Submissions</div><div className="text-2xl font-semibold">{report.submissionCount}</div></div><div className="rounded-md bg-muted p-3"><div className="text-xs text-muted-foreground">Questions</div><div className="text-2xl font-semibold">{report.totalQuestions}</div></div><div className="rounded-md bg-muted p-3"><div className="text-xs text-muted-foreground">Response sheet</div><a className="text-sm underline" href={report.spreadsheetUrl} target="_blank" rel="noreferrer">Open Google Sheet</a></div></div>
      {report.submissions.map((s,i)=><div key={`${report.quizId}-${i}`} className="border rounded-md p-3 space-y-3"><button className="w-full text-left flex flex-wrap justify-between gap-2 font-medium" onClick={()=>setExpanded(expanded===`${report.quizId}-${i}`?"":`${report.quizId}-${i}`)}><span>{s.studentName || "Student"} · Class {s.studentClass || report.grade} · Roll {s.rollNumber || "—"}</span><span>{s.score}/{s.totalQuestions} ({s.percentage}%) · {expanded===`${report.quizId}-${i}`?"Hide":"View answers"}</span></button><p className="text-xs text-muted-foreground">Submitted: {s.submittedAt || "—"}</p>{expanded===`${report.quizId}-${i}` && <div className="space-y-3">{s.questionResults.map(q=><div key={q.questionNumber} className="border-t pt-3 text-sm space-y-1"><p className="font-medium">{q.questionNumber}. {q.question}</p><p>Student answer: {q.answer || "No answer recorded"}</p><p>Correct answer: {q.correctAnswer}</p><p className={q.isCorrect?"text-green-700":"text-red-700"}>{q.isCorrect?"Correct":"Incorrect"}</p><p className="text-muted-foreground">Explanation: {q.explanation}</p></div>)}</div>}</div>)}
    </Card>)}
  </div></div>;
}
