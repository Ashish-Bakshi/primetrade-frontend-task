import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import { createNote, getNotes, getNoteById, updateNote, deleteNote } from "../controllers/note.controller";
import { validate } from "../middlewares/validate.middleware";
import { createNoteSchema, updateNoteSchema } from "../validators/note.schema";

const router = Router();

router.use(protect);

router
  .route("/")
  .post(protect, validate(createNoteSchema), createNote)
  .get(protect, getNotes);

router
  .route("/:id")
  .get(protect, getNoteById)
  .put(protect, validate(updateNoteSchema), updateNote)
  .delete(protect, deleteNote);

export default router;
