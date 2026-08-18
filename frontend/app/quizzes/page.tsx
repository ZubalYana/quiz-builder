'use client'

import { useState, useEffect } from 'react';
import QuizCard from '@/components/quiz/QuizCard';
import type { Quiz } from '@/types/quiz';
import { apiFetch } from '@/services/apiFetch';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Link from 'next/link';

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this quiz?')) return;
    try {
      await apiFetch(`/quizzes/${id}`, { method: 'DELETE' });
      setQuizzes((prev) => prev.filter((quiz) => quiz.id !== id));
      alert('Success!')
    } catch {
      alert('Failed to delete quiz');
    }
  }

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await apiFetch('/quizzes', { method: 'GET' });
        const data = await res.json();
        if (!cancelled) {
          setQuizzes(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="min-h-screen bg-(--bg) p-4 sm:p-6 lg:p-10 font-body text-(--ink)">
      <div className="max-w-5xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black font-display tracking-tight text-(--ink)">
              Dashboard
            </h1>
            <p className="text-(--muted) mt-2 text-sm sm:text-base">
              Manage and create your custom quizzes.
            </p>
          </div>
          <Link href="/create" className="w-full sm:w-auto">
            <Button 
              variant="contained" 
              size="large"
              startIcon={<AddIcon />}
              sx={{ width: { xs: '100%', sm: 'auto' }, borderRadius: '8px', textTransform: 'none', fontWeight: 600, backgroundColor: 'var(--accent)' }}
            >
              Create Quiz
            </Button>
          </Link>
        </header>

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-pulse flex space-x-4 items-center text-(--muted)">
              Loading your quizzes...
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mb-8">
            <p className="font-semibold">Failed to load quizzes</p>
            <p className="text-sm opacity-90">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {quizzes.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} onDelete={() => handleDelete(quiz.id)} />
          ))}
        </div>

        {!loading && quizzes.length === 0 && !error && (
          <div className="text-center py-20 bg-(--surface) rounded-3xl border border-gray-200 shadow-sm mt-8 flex flex-col items-center">
            <div className="w-20 h-20 bg-(--accent-soft) rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">📝</span>
            </div>
            <h3 className="text-xl font-bold font-display mb-2">No quizzes yet</h3>
            <p className="text-(--muted) mb-6 max-w-sm">
              Get started by creating your first interactive quiz for your students or team.
            </p>
            <Link href="/create">
              <Button variant="outlined" sx={{ borderRadius: '8px', textTransform: 'none' }}>
                Create your first quiz
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}