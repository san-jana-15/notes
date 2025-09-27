import React from "react";
import { useNotes } from "../context/NotesContext";

// Removed props: searchValue, selectedTag
const Trash = () => {
  const { notes, restoreFromTrash, deleteNotePermanently } = useNotes();

  // Filtering is now only by status (trashed)
  const trashedNotes = notes
    .filter((n) => n.trashed);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to permanently delete this note? This action cannot be undone.")) {
      deleteNotePermanently(id);
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-700">🗑️ Trash</h1>

      {trashedNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-gray-400 py-20 bg-white rounded-xl shadow-inner mt-4">
          <span className="text-5xl mb-2">🧹</span>
          <p className="text-lg">Trash is empty. Nothing to worry about!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {trashedNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white p-5 rounded-xl shadow-md transition duration-300 border-l-4 border-red-500 flex flex-col justify-between"
            >
              <div>
                <h2 className="font-extrabold text-xl mb-2 text-gray-800 line-clamp-2">
                  {note.title || "Untitled"}
                </h2>
                <p className="text-gray-600 mb-4 text-sm line-clamp-4">{note.content}</p>
              </div>

              {/* Tags section removed */}

              {/* Actions */}
              <div className="flex justify-end gap-3 mt-2 pt-3 border-t border-gray-100">
                <button
                  onClick={() => restoreFromTrash(note.id)}
                  className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition shadow-sm"
                >
                  Restore
                </button>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition shadow-sm"
                >
                  Delete Permanently
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trash;