'use client'

import type { Question, CheckBoxResponse } from '@/types/quiz';
import { 
  TextField, MenuItem, Select, Radio, Checkbox, 
  FormControlLabel, RadioGroup, IconButton, Button 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/DeleteOutlineOutlined';
import AddIcon from '@mui/icons-material/Add';

interface QuestionCardProps {
  question: Question;
  index: number;
  onRemove: () => void;
  onUpdate: (field: keyof Question, value: string | boolean | CheckBoxResponse[] | null) => void;
  onUpdateCheckbox: (optIndex: number, field: 'text' | 'checked', value: string | boolean) => void;
  onAddCheckbox: () => void;
  onRemoveCheckbox: (optIndex: number) => void;
}

export default function QuestionCard({
  question,
  index,
  onRemove,
  onUpdate,
  onUpdateCheckbox,
  onAddCheckbox,
  onRemoveCheckbox
}: QuestionCardProps) {
  return (
    <article className="bg-(--surface) rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 sm:p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold font-display flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-(--accent-soft) text-(--accent) flex items-center justify-center text-sm font-black">
              {index + 1}
            </span>
            Question
          </h3>
          <IconButton color="error" onClick={onRemove} size="small" className="hover:bg-red-50">
            <DeleteIcon />
          </IconButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8">
            <TextField 
              fullWidth 
              label="Question text" 
              value={question.text} 
              onChange={(e) => onUpdate('text', e.target.value)}
              required
            />
          </div>
          <div className="md:col-span-4">
            <Select 
              fullWidth 
              value={question.type} 
              onChange={(e) => onUpdate('type', e.target.value)}
            >
              <MenuItem value="BOOLEAN">True / False</MenuItem>
              <MenuItem value="INPUT">Short Answer</MenuItem>
              <MenuItem value="CHECKBOX">Multiple Choice</MenuItem>
            </Select>
          </div>
        </div>
      </div>

      <div className="bg-(--accent-soft) p-6 sm:p-8 border-t border-black/5">
        <p className="text-sm font-bold uppercase tracking-wider text-(--accent) mb-4">
          Correct Answer Layout
        </p>
        
        {question.type === 'BOOLEAN' && (
          <RadioGroup 
            row 
            value={question.booleanResponse?.toString() || 'true'} 
            onChange={(e) => onUpdate('booleanResponse', e.target.value === 'true')}
            className="gap-4"
          >
            <div className="bg-(--surface) px-4 py-2 rounded-xl shadow-sm border border-black/5">
              <FormControlLabel value="true" control={<Radio />} label="True is correct" className="m-0" />
            </div>
            <div className="bg-(--surface) px-4 py-2 rounded-xl shadow-sm border border-black/5">
              <FormControlLabel value="false" control={<Radio />} label="False is correct" className="m-0" />
            </div>
          </RadioGroup>
        )}

        {question.type === 'INPUT' && (
          <TextField 
            fullWidth 
            label="Expected exact string" 
            value={question.inputResponse || ''} 
            onChange={(e) => onUpdate('inputResponse', e.target.value)}
            required
            className="bg-(--surface) rounded-xl"
          />
        )}

        {question.type === 'CHECKBOX' && (
          <div className="flex flex-col gap-3">
            {question.checkBoxResponse?.map((opt, optIndex) => (
              <div key={optIndex} className="flex items-center gap-3 bg-(--surface) p-2 sm:p-3 rounded-xl shadow-sm border border-black/5">
                <Checkbox 
                  checked={opt.checked} 
                  onChange={(e) => onUpdateCheckbox(optIndex, 'checked', e.target.checked)}
                />
                <TextField 
                  size="small" 
                  fullWidth 
                  placeholder={`Option ${optIndex + 1}`}
                  value={opt.text}
                  onChange={(e) => onUpdateCheckbox(optIndex, 'text', e.target.value)}
                  required
                  sx={{ 
                    "& fieldset": { border: "none" },
                    "& .MuiInputBase-root": { paddingLeft: 0 }
                  }}
                />
                <IconButton color="error" onClick={() => onRemoveCheckbox(optIndex)} size="small">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </div>
            ))}
            <Button 
              startIcon={<AddIcon />} 
              onClick={onAddCheckbox} 
              sx={{ mt: 2, alignSelf: 'flex-start', textTransform: 'none', fontWeight: 600 }}
            >
              Add Option
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}