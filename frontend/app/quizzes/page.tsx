'use client'

import { useState, useEffect } from 'react';
import QuizCard from '@/components/quiz/QuizCard';
import type { Quiz } from '@/types/quiz';
import { apiFetch } from '@/services/apiFetch';
export default function Quizzes() {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null)

    async function fetchQuizzes(){
        setLoading(true)
        try{
        const res = await apiFetch('/quizzes', {
            method: 'GET'
        });
        const data = await res.json();
        setQuizzes(data);
        console.log(data)
        setError(null)
    }catch(err){
        const message = err instanceof Error? err.message : 'Unknown error'
        setError(message)
    }finally{
        setLoading(false)
    }
    }
    useEffect(()=>{
        fetchQuizzes()
    }, [])
  return (
    <div>
        {quizzes.map((quiz)=>(
            <QuizCard quiz={quiz} key={quiz.id}/>
        ))}
    </div>
  );
}
