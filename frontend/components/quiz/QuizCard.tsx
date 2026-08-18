'use client'

import type { Quiz } from "@/types/quiz";
import Link from "next/link";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/DeleteOutlineOutlined";

interface QuizCardProps {
  quiz: Quiz;
  onDelete: () => void;
}

export default function QuizCard({ quiz, onDelete }: QuizCardProps) {
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete();
  };

  return (
    <Link href={`/quizzes/${quiz.id}`} className="group block h-full">
      <div className="h-full bg-(--surface) p-6 rounded-2xl border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-(--accent) flex flex-col justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold mb-2 font-display text-(--ink) line-clamp-2">
            {quiz.title}
          </h2>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-(--accent-soft) text-(--accent)">
            {quiz.numberOfQuestions} Question{quiz.numberOfQuestions !== 1 && 's'}
          </span>
        </div>
        
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <span className="text-sm font-medium text-(--accent) opacity-0 group-hover:opacity-100 transition-opacity">
            View details →
          </span>
          <IconButton 
            onClick={handleDeleteClick} 
            color="error" 
            size="small"
            className="opacity-50 hover:opacity-100 transition-opacity bg-red-50 hover:bg-red-100"
            aria-label="delete"
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </div>
      </div>
    </Link>
  );
}