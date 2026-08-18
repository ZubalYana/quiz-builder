import { Router } from "express";
import { create, getById, getAll, remove } from "./quizzesController";
const router = Router()

router.post('/', create);
router.get('/:id', getById);
router.get('/', getAll);
router.delete('/:id', remove)

export default router;