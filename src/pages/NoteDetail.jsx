import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useNotes } from "../context/NotesContext";

const NoteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notes, togglePin, toggleArchive, moveToTrash } = useNotes();

  const note = notes.find((n) => n.id === parseInt(id));

  if (!note) return <p className="p-6 text-gray-500">Note not found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-blue-600 hover:underline"
      >
        ← Back
      </button>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-4">{note.title || "Untitled"}</h1>
        <p className="text-gray-700 mb-4 whitespace-pre-line">{note.content}</p>

        {note.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {note.tags.map((tag, i) => (
              <span key={i} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-3 mt-4">
          <button
            onClick={() => togglePin(note.id)}
            className={`px-4 py-2 rounded-lg text-white ${
              note.pinned ? "bg-yellow-500 hover:bg-yellow-600" : "bg-gray-500 hover:bg-gray-600"
            }`}
          >
            {note.pinned ? "Unpin" : "Pin"}
          </button>

          <button
            onClick={() => toggleArchive(note.id)}
            className={`px-4 py-2 rounded-lg text-white ${
              note.archived ? "bg-gray-400 hover:bg-gray-500" : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {note.archived ? "Unarchive" : "Archive"}
          </button>

          <button
            onClick={() => moveToTrash(note.id)}
            className="px-4 py-2 rounded-lg text-white bg-red-500 hover:bg-red-600"
          >
            Trash
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteDetail;
