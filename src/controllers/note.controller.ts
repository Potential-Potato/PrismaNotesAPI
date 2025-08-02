import { PrismaClient } from "../generated/prisma/client";
import { Request, Response } from "express";
import {
  noteIdParamSchema,
  createNoteSchema,
  updateNoteSchema,
} from "../schemas/note.schema";

const prisma = new PrismaClient();

export const getAllNotes = async (req: Request, res: Response) => {
  const getAll = await prisma.notes.findMany();
  res.json(getAll);
};

export const getOneNote = async (req: Request, res: Response) => {
  const { id } = noteIdParamSchema.parse(req.params);

  const results = await prisma.notes.findUnique({
    where: { id },
  });
  res.json(results);
};

export const createNote = async (req: Request, res: Response) => {
  const { title, content } = createNoteSchema.parse(req.body);

  const newNote = await prisma.notes.create({
    data: { title, content },
  });

  res.json(newNote);
};

export const updateOneNote = async (req: Request, res: Response) => {
  const { id } = noteIdParamSchema.parse(req.params);
  const { title, content } = updateNoteSchema.parse(req.body);

  const newNote = await prisma.notes.update({
    where: { id },
    data: { title, content },
  });

  res.json(newNote);
};

export const deleteOneNote = async (req: Request, res: Response) => {
  const { id } = noteIdParamSchema.parse(req.params);

  const newNote = await prisma.notes.delete({ where: { id } });
  res.json(newNote);
};
