'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Question, CheckBoxResponse } from '@/types/quiz';
import { apiFetch } from '@/services/apiFetch';
import QuestionCard from '@/components/ui/QuestionCard';

import { Button, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function CreateQuiz() {
  const router = useRouter();
  
  const [title, setTitle] = useState<string>('');
  const [questions, setQuestions] = useState<Question[]>([
    { text: '', type: 'BOOLEAN', booleanResponse: true }
  ]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addQuestion = () => {
    setQuestions([...questions, { text: '', type: 'BOOLEAN', booleanResponse: true }]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, field: keyof Question, value: string | boolean | CheckBoxResponse[] | null) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    
    if (field === 'type') {
      if (value === 'BOOLEAN') updated[index].booleanResponse = true;
      if (value === 'INPUT') updated[index].inputResponse = '';
      if (value === 'CHECKBOX') updated[index].checkBoxResponse = [
        { text: '', checked: false },
        { text: '', checked: false }
      ];
    }
    setQuestions(updated);
  };

  const updateCheckboxOption = (qIndex: number, optIndex: number, field: 'text' | 'checked', value: string | boolean) => {
    const updated = [...questions];
    const opts = updated[qIndex].checkBoxResponse || [];
    opts[optIndex] = { ...opts[optIndex], [field]: value };
    updated[qIndex].checkBoxResponse = opts;
    setQuestions(updated);
  };

  const addCheckboxOption = (qIndex: number) => {
    const updated = [...questions];
    updated[qIndex].checkBoxResponse = [...(updated[qIndex].checkBoxResponse || []), { text: '', checked: false }];
    setQuestions(updated);
  };

  const removeCheckboxOption = (qIndex: number, optIndex: number) => {
    const updated = [...questions];
    updated[qIndex].checkBoxResponse = updated[qIndex].checkBoxResponse?.filter((_, i) => i !== optIndex);
    setQuestions(updated);
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) return setError("Quiz title is required.");
    if (questions.length === 0) return setError("Add at least one question.");
    
    setLoading(true);
    try {
      const payload = { title, questions };
      const res = await apiFetch('/quizzes', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        router.push('/quizzes');
      } else {
        const errorData = await res.json();
        setError(errorData.message || 'Failed to create quiz.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'A network error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-(--bg) p-4 sm:p-6 lg:p-10 font-body text-(--ink)">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex flex-col gap-8">
        
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <Button 
            onClick={() => router.push('/quizzes')} 
            startIcon={<ArrowBackIcon />}
            sx={{ textTransform: 'none', color: 'var(--muted)' }}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            type="submit" 
            disabled={loading}
            startIcon={<SaveIcon />}
            sx={{ width: { xs: '100%', sm: 'auto' }, borderRadius: '8px', py: 1.5, px: 4, textTransform: 'none', fontWeight: 600, backgroundColor: 'var(--accent)' }}
          >
            {loading ? 'Publishing...' : 'Publish Quiz'}
          </Button>
        </header>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
            {error}
          </div>
        )}

        <section className="bg-(--surface) p-6 sm:p-10 rounded-3xl shadow-sm border border-gray-200">
          <label className="block text-sm font-bold uppercase tracking-wider text-(--muted) mb-2">
            Quiz Title
          </label>
          <TextField 
            fullWidth 
            variant="standard"
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Name your quiz..."
            required
            sx={{
              "& .MuiInputBase-input": { 
                fontSize: { xs: '2rem', sm: '2.5rem' }, 
                fontWeight: 900, 
                fontFamily: 'var(--font-display)', 
                paddingBottom: '8px' 
              }
            }}
          />
        </section>

        <div className="flex flex-col gap-8">
          {questions.map((q, qIndex) => (
            <QuestionCard 
              key={qIndex}
              question={q}
              index={qIndex}
              onRemove={() => removeQuestion(qIndex)}
              onUpdate={(field, value) => updateQuestion(qIndex, field, value)}
              onUpdateCheckbox={(optIndex, field, value) => updateCheckboxOption(qIndex, optIndex, field, value)}
              onAddCheckbox={() => addCheckboxOption(qIndex)}
              onRemoveCheckbox={(optIndex) => removeCheckboxOption(qIndex, optIndex)}
            />
          ))}
        </div>

        <div className="flex justify-center mt-4 pb-12">
          <Button 
            variant="outlined" 
            startIcon={<AddIcon />} 
            onClick={addQuestion} 
            size="large"
            sx={{ 
              borderRadius: '999px', 
              px: 4, py: 1.5, 
              textTransform: 'none', 
              fontWeight: 600, 
              borderStyle: 'dashed', 
              borderWidth: '2px', 
              borderColor: 'var(--muted)', 
              color: 'var(--ink)' 
            }}
          >
            Add New Question
          </Button>
        </div>
      </form>
    </div>
  );
}