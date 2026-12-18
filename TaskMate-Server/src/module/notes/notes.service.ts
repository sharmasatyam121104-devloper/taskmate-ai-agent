import NoteModel from "./notes.model.js";

export const createNoteService = async (data: any, userId: any) => {

  const note = await NoteModel.create({
    title: data.title,
    description: data.description,
    content: data.content,
    createdBy: userId
  });

  return { status: 200, body: { success: true, message: "Notes created successfully", data: note } };
};

export const getAllNotesService = async (userId: any) => {

  const notes = await NoteModel.find({
    createdBy: userId,
    status: { $ne: "archived" }
  }).sort({ createdAt: -1 });

  return { status: 200, body: { success: true, message: "Notes fetched successfully", count: notes.length, data: notes } };
};

export const getNotesByIdService = async (id: any, userId: any) => {
  if (!id) {
    return { status: 400, body: { success: false, data: null, message: "Note ID is required" } };
  }

  const note = await NoteModel.findOne({ _id: id, createdBy: userId, status: { $ne: "archived" } });
  if (!note) {
    return { status: 404, body: { success: false, data: null, message: "Note not found" } };
  }

  return { status: 200, body: { success: true, message: "Note fetched successfully", data: note } };
};

export const updateNotesByIdService = async (id: any, data: any, userId: any) => {
  if (!id) {
    return { status: 400, body: { success: false, data: null, message: "Note ID is required" } };
  }

  if(!data.content || !data.description){
    return  { status: 400, body: { success: false, data: null, message: "content and description both are required." } };
  }

  const notes = await NoteModel.findOneAndUpdate(
    { _id: id, createdBy: userId, status: { $ne: "archived" } },
    { description: data.description, content: data.content, status: "updated" },
    { returnDocument: "after", runValidators: true }
  );

  if (!notes) {
    return { status: 404, body: { success: false, data: null, message: "Note not found or already archived" } };
  }

  return { status: 200, body: { success: true, data: notes, message: "Note updated successfully" } };
};

export const deleteNotesByIdService = async (id: any, userId: any) => {
  if (!id) {
    return { status: 400, body: { success: false, data: null, message: "Note ID is required" } };
  }

  const notes = await NoteModel.findOneAndUpdate(
    { _id: id, createdBy: userId, status: { $ne: "archived" } },
    { $set: { status: "archived" } },
    { returnDocument: "after", runValidators: true }
  );

  if (!notes) {
    return { status: 404, body: { success: false, data: null, message: "Note not found or already archived" } };
  }

  return { status: 200, body: { success: true, data: notes, message: "Note archived successfully" } };
};

export const searchNotesService = async (search: any, userId: any) => {
  if (!search) {
    return { status: 400, body: { success: false, data: null, message: "Search query is required" } };
  }

  const notes = await NoteModel.find({
    createdBy: userId,
    status: { $ne: "archived" },
    $or: [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { content: { $regex: search, $options: "i" } }
    ]
  }).sort({ createdAt: -1 });

  return { status: 200, body: { success: true, message: "Search results fetched successfully", count: notes.length, data: notes } };
};
