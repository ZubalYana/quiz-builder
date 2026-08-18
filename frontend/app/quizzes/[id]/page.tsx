'use client'

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { Quiz } from '@/types/quiz';
import { apiFetch } from '@/services/apiFetch';
import ReadOnlyQuestionCard from '@/components/ui/ReadOnlyQuestionCard';
import { Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function QuizDetails() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchQuiz() {
      try {
        const res = await apiFetch(`/quizzes/${id}`);
        if (!res.ok) throw new Error('Quiz not found');
        const data = await res.json();
        setQuiz(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch quiz');
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchQuiz();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-(--bg) flex justify-center items-center font-body">
        <p className="text-(--muted) animate-pulse font-medium text-lg">Loading quiz structure...</p>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="min-h-screen bg-(--bg) flex flex-col justify-center items-center gap-6 font-body">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center text-3xl font-bold">
          !
        </div>
        <h2 className="text-2xl font-bold font-display text-(--ink)">
          {error || 'Quiz not found'}
        </h2>
        <Button 
          onClick={() => router.push('/quizzes')} 
          variant="contained"
          startIcon={<ArrowBackIcon />}
          sx={{ textTransform: 'none', borderRadius: '8px', backgroundColor: 'var(--accent)' }}
        >
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-(--bg) p-4 sm:p-6 lg:p-10 font-body text-(--ink)">
      <div className="max-w-4xl mx-auto">
        <Button 
          onClick={() => router.push('/quizzes')} 
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 4, textTransform: 'none', color: 'var(--muted)' }}
        >
          Back to Dashboard
        </Button>

        <header className="bg-(--surface) p-6 sm:p-10 rounded-3xl shadow-sm border border-gray-200 mb-8">
          <span className="inline-block px-3 py-1 bg-(--accent-soft) text-(--accent) text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            Read-Only Preview
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-display text-(--ink) leading-tight">
            {quiz.title}
          </h1>
          <p className="text-(--muted) mt-4 font-medium">
            This quiz contains {quiz.questions?.length || 0} questions.
          </p>
        </header>

        <div className="flex flex-col gap-8">
          {quiz.questions?.map((q, index) => (
            <ReadOnlyQuestionCard key={q.id} question={q} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}