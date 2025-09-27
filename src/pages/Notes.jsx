import React, { useState } from "react";
import { useNotes } from "../context/NotesContext";
import NoteCard from "../components/NoteCard";
import NoteModal from "../components/NoteModal";

// Removed props: searchValue, selectedTag, setSelectedTag
const Notes = () => {
  const { notes, addNote, togglePin, toggleArchive, moveToTrash } = useNotes();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  // Removed tags state
  const [modalNote, setModalNote] = useState(null);

  const handleAddNote = () => {
    if (!title && !content) return;
    addNote({
      id: Date.now(),
      title,
      content,
      tags: [], // Tags are now an empty array by default
      pinned: false,
      archived: false,
      trashed: false,
    });
    setTitle("");
    setContent("");
  };

  // Filtering is now only by status (not archived, not trashed)
  const activeNotes = notes.filter((n) => !n.archived && !n.trashed);

  const pinnedNotes = activeNotes.filter(n => n.pinned);
  const otherNotes = activeNotes.filter(n => !n.pinned);

  return (
    <div>
      {/* Add Note Form: Tag input removed */}
      <div className="mb-8 bg-white shadow-xl p-6 rounded-2xl max-w-2xl mx-auto">
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="border border-gray-200 p-3 rounded-lg w-full mb-3 text-lg font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        />
        <textarea
          placeholder="Content (Markdown supported)"
          value={content}
          onChange={e => setContent(e.target.value)}
          className="border border-gray-200 p-3 rounded-lg w-full mb-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
          rows={4}
        />
        {/* Tag input field removed */}
        
        <button
          onClick={handleAddNote}
          disabled={!title && !content}
          className="bg-blue-600 text-white px-6 py-2 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed mt-1"
        >
          Create Note
        </button>
      </div>

      {/* Pinned Notes */}
      {pinnedNotes.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-3 text-gray-700 border-b border-blue-200 pb-1">📌 Pinned</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
            {pinnedNotes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onClick={() => setModalNote(note)}
                onPin={togglePin}
                onArchive={toggleArchive}
                onTrash={moveToTrash}
              />
            ))}
          </div>
        </>
      )}

      {/* Other Notes */}
      <h2 className="text-xl font-bold mb-3 text-gray-700 border-b border-gray-300 pb-1">📝 Notes</h2>
      {otherNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-gray-400 py-20 bg-white rounded-xl shadow-inner mt-4">
          <span className="text-5xl mb-2">✨</span>
          <p className="text-lg">No notes yet. Create your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {otherNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onClick={() => setModalNote(note)}
              onPin={togglePin}
              onArchive={toggleArchive}
              onTrash={moveToTrash}
            />
          ))}
        </div>
      )}

      {/* Note Modal */}
      {modalNote && (
        <NoteModal note={modalNote} onClose={() => setModalNote(null)} />
      )}
    </div>
  );
};

export default Notes;