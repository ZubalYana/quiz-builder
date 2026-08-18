export interface CheckBoxResponse {
  id?: number;
  text: string;
  checked: boolean;
  questionId?: string;
}

export interface Question {
  id?: string;
  text: string;
  type: 'BOOLEAN' | 'INPUT' | 'CHECKBOX';
  quizId?: string;
  booleanResponse?: boolean | null;
  inputResponse?: string | null;
  checkBoxResponse?: CheckBoxResponse[];
}

export interface Quiz {
  id: string;
  title: string;
  numberOfQuestions?: number; 
  questions?: Question[];     
}