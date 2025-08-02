import { type NextFunction, type Request, type Response } from "express";
import { ZodError } from "zod";

export function zodMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ZodError) {
    return res.status(400).json({ errorZod: err.flatten() });
  }

  if (err instanceof Error) {
    return res.status(400).json({ messageZod: err.message });
  }

  res.status(500).json({ messageZod: "Internal server error" });
}
