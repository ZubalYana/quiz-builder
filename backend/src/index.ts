import 'dotenv/config';
import express from 'express';
import cors from 'cors'
import quizzesRouter from './features/quizzes/quizzesRoutes';

const PORT = process.env.PORT || 7000;
const app = express();
app.use(express.json());
app.use(cors());
app.use('/quizzes', quizzesRouter);

app.listen(PORT, ()=>{
    console.log('Express server listening on PORT:', PORT)
})