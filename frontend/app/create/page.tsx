'use client'

import { useState } from 'react';
import type { Question } from '@/types/quiz';
import { apiFetch } from '@/services/apiFetch';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Link from 'next/link';

export default function CreateQuiz() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState<string>('');
  const [questions, setQuestion] = useState<Question[]>([])

  return (
    <div className="min-h-screen bg-(--bg) p-4 sm:p-6 lg:p-10 font-body text-(--ink)">

    </div>
  );
}