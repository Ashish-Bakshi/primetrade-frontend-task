import Note from "../models/note.model";
import logger from "../config/logger";

// CREATE Note
export const createNote = async (req: any, res: any) => {
  try {
    logger.info(`ACTION ${req.correlationId} | Create Note | User: ${req.user._id}`);

    const note = (await Note.create({ ...req.body, user: req.user._id })) as any;

    logger.info(`SUCCESS ${req.correlationId} | Note Created: ${note._id}`);

    res.json(note);
  } catch (err: any) {
    logger.error(`FAIL ${req.correlationId} | Create Note Error: ${err.message}`);
    throw err;
  }
};

// GET All Notes
export const getNotes = async (req: any, res: any) => {
  try {
    logger.info(`ACTION ${req.correlationId} | Get Notes | User: ${req.user._id}`);

    const q = req.query.q;
    const filter: any = { user: req.user._id };

    if (q) filter.$or = [{ title: new RegExp(q, "i") }, { content: new RegExp(q, "i") }];

    const notes = await Note.find(filter).sort({ updatedAt: -1 });

    logger.info(`SUCCESS ${req.correlationId} | Notes Fetched: ${notes.length}`);

    res.json(notes);
  } catch (err: any) {
    logger.error(`FAIL ${req.correlationId} | Get Notes Error: ${err.message}`);
    throw err;
  }
};

// GET Single Note
export const getNoteById = async (req: any, res: any) => {
  try {
    logger.info(
      `ACTION ${req.correlationId} | Get Single Note | Note: ${req.params.id} | User: ${req.user._id}`
    );

    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id, // ensure ownership
    });

    if (!note) {
      logger.warn(
        `FAIL ${req.correlationId} | Note not found or unauthorized: ${req.params.id}`
      );
      return res.status(404).json({ error: "Note not found" });
    }

    logger.info(
      `SUCCESS ${req.correlationId} | Note Fetched: ${note._id}`
    );

    res.json(note);
  } catch (err: any) {
    logger.error(
      `FAIL ${req.correlationId} | Get Note Error: ${err.message}`
    );
    throw err;
  }
};

// UPDATE Note
export const updateNote = async (req: any, res: any) => {
  try {
    logger.info(
      `ACTION ${req.correlationId} | Update Note | Note: ${req.params.id} | User: ${req.user._id}`
    );

    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      logger.warn(
        `FAIL ${req.correlationId} | Note not found or unauthorized: ${req.params.id}`
      );
      return res.status(404).json({ error: "Note not found" });
    }

    // Update fields
    if (req.body.title) note.title = req.body.title;
    if (req.body.content) note.content = req.body.content;

    await note.save();

    logger.info(
      `SUCCESS ${req.correlationId} | Note Updated: ${note._id}`
    );

    res.json(note);
  } catch (err: any) {
    logger.error(
      `FAIL ${req.correlationId} | Update Note Error: ${err.message}`
    );
    throw err;
  }
};

// DELETE Note
export const deleteNote = async (req: any, res: any) => {
  try {
    logger.info(
      `ACTION ${req.correlationId} | Delete Note | Note: ${req.params.id} | User: ${req.user._id}`
    );

    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!note) {
      logger.warn(
        `FAIL ${req.correlationId} | Note not found or unauthorized: ${req.params.id}`
      );
      return res.status(404).json({ error: "Note not found" });
    }

    await note.deleteOne();

    logger.info(
      `SUCCESS ${req.correlationId} | Note Deleted: ${req.params.id}`
    );

    res.json({ success: true });
  } catch (err: any) {
    logger.error(
      `FAIL ${req.correlationId} | Delete Note Error: ${err.message}`
    );
    throw err;
  }
};
