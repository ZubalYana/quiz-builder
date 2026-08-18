import type { Request, Response } from "express";
import { quizzesService } from "./quizzesService";

export async function create(req: Request, res: Response) {
  try {
    const result = await quizzesService.create(req.body);
    if ("error" in result) {
      return res.status(400).json({ error: result.error });
    }
    return res.status(201).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return res.status(500).json({ error: message });
  }
}

export async function getAll(req: Request, res: Response) {
  try {
    const result = await quizzesService.getAll();
    if ("error" in result) {
      return res.status(500).json({ error: result.error });
    }
    return res.status(200).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return res.status(500).json({ error: message });
  }
}

export async function getById(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    if (!id) {
      return res.status(400).json({ error: "Id was not provided" });
    }
    const result = await quizzesService.getById(id);
    if (result == null) {
      return res.status(404).json({ error: "Quiz not found" });
    }
    if ("error" in result) {
      return res.status(400).json({ error: result.error });
    }
    return res.status(200).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return res.status(500).json({ error: message });
  }
}

export async function remove(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    if (!id) {
      return res.status(400).json({ error: "Id was not provided" });
    }
    const result = await quizzesService.delete(id);
     if ("error" in result) {
      return res.status(400).json({ error: result.error });
    }
    return res.status(200).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return res.status(500).json({ error: message });
  }
}
