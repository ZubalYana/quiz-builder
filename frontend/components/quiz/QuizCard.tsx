import type { Quiz } from "@/types/quiz"
interface QuizCard{
    quiz:Quiz
}
export default function QuizCard({quiz}: QuizCard){
    return(
        <div>
            <h2>{quiz.title}</h2>
        </div>
    )
}