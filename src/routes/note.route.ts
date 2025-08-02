import { Router } from "express";
import {
  createNote,
  deleteOneNote,
  getAllNotes,
  getOneNote,
  updateOneNote,
} from "../controllers/note.controller";

const router = Router();

router.get("/", getAllNotes);
router.post("/", createNote);
router.get("/:id", getOneNote);
router.patch("/:id", updateOneNote);
router.delete("/:id", deleteOneNote);

export default router;
