import prisma from "../config/prisma.js";

export const createNote = async (req, res) => {
  try {

    const { title, content } = req.body;

    const note = await prisma.note.create({
      data: {
        title,
        content,
        userId: req.user.id
      }
    });

    res.status(201).json(note);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }
};

export const getNotes = async (req, res) => {
  try {

    const notes = await prisma.note.findMany({
      where: {
        userId: req.user.id
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    res.status(200).json(notes);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }
};

export const updateNote = async (req, res) => {
  try {

    const { id } = req.params;

    const { title, content } = req.body;

    const note = await prisma.note.findFirst({
      where: {
        id: Number(id),
        userId: req.user.id
      }
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found"
      });
    }

    const updatedNote = await prisma.note.update({
      where: {
        id: Number(id)
      },
      data: {
        title,
        content
      }
    });

    res.status(200).json(updatedNote);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }
};

export const deleteNote = async (req, res) => {
  try {

    const { id } = req.params;

    const note = await prisma.note.findFirst({
      where: {
        id: Number(id),
        userId: req.user.id
      }
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found"
      });
    }

    await prisma.note.delete({
      where: {
        id: Number(id)
      }
    });

    res.status(200).json({
      message: "Note deleted"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }
};