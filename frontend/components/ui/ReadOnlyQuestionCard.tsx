'use client'

import type { Question } from '@/types/quiz';
import { 
  Radio, Checkbox, TextField, 
  FormControlLabel, RadioGroup 
} from '@mui/material';

interface ReadOnlyQuestionCardProps {
  question: Question;
  index: number;
}

export default function ReadOnlyQuestionCard({ question, index }: ReadOnlyQuestionCardProps) {
  return (
    <article className="bg-(--surface) rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 sm:p-8 border-b border-gray-100">
        <div className="flex items-start gap-4">
          <span className="shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm font-black mt-0.5">
            {index + 1}
          </span>
          <div>
            <h3 className="text-xl font-bold text-(--ink)">
              {question.text}
            </h3>
            <span className="text-sm font-medium text-(--muted) mt-1 block uppercase tracking-wide">
              Type: {question.type.toLowerCase().replace('_', ' ')}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-(--accent-soft) p-6 sm:p-8 pl-6 sm:pl-20 border-t border-black/5">
        <p className="text-sm font-bold uppercase tracking-wider text-(--accent) mb-4">
          Expected Answer Layout
        </p>

        {question.type === 'BOOLEAN' && (
          <RadioGroup row value={question.booleanResponse === true ? 'true' : 'false'} className="gap-4">
            <div className="bg-(--surface) px-4 py-2 rounded-xl border border-black/5 shadow-sm opacity-80">
              <FormControlLabel 
                value="true" 
                control={<Radio disabled />} 
                label={<span className="text-(--ink) font-medium">True</span>} 
                className="m-0" 
              />
            </div>
            <div className="bg-(--surface) px-4 py-2 rounded-xl border border-black/5 shadow-sm opacity-80">
              <FormControlLabel 
                value="false" 
                control={<Radio disabled />} 
                label={<span className="text-(--ink) font-medium">False</span>} 
                className="m-0" 
              />
            </div>
          </RadioGroup>
        )}

        {question.type === 'INPUT' && (
          <TextField
            fullWidth
            variant="outlined"
            value={question.inputResponse || ''}
            disabled
            className="bg-(--surface) rounded-xl opacity-80"
            sx={{
              "& .MuiInputBase-input.Mui-disabled": {
                WebkitTextFillColor: "var(--ink)",
                opacity: 1
              }
            }}
          />
        )}

        {question.type === 'CHECKBOX' && (
          <div className="flex flex-col gap-3">
            {question.checkBoxResponse?.map((opt, i) => (
              <div key={i} className="flex items-center gap-3 bg-(--surface) p-3 rounded-xl border border-black/5 shadow-sm opacity-80">
                <FormControlLabel
                  control={<Checkbox checked={opt.checked} disabled color="primary" />}
                  label={<span className="text-(--ink) font-medium">{opt.text}</span>}
                  className="w-full m-0"
                  sx={{
                    "& .MuiFormControlLabel-label.Mui-disabled": {
                      color: "var(--ink)"
                    },
                    "& .MuiCheckbox-root.Mui-disabled": {
                      color: opt.checked ? "var(--accent)" : "rgba(0, 0, 0, 0.26)"
                    }
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}