import { quizzesRepository } from "./quizzesRepository";
import { QuizSchema } from "./quizzesSchema";

export const quizzesService = {
    async create(data: unknown){
        const parsed = await QuizSchema.safeParse(data);
        if(parsed.error) return { error: parsed.error }
        return await quizzesRepository.create(parsed.data)
    },
    async getAll(){
        return await quizzesRepository.getAll()
    },
    async getById(id: string){
        if(!id) return { error: 'Id not found' }
        return await quizzesRepository.getById(id)
    },
    async delete(id: string){
        if(!id) return { error: 'Id not found'}
        return await quizzesRepository.delete(id)
    }
}