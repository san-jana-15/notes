import React from "react";
import { useNotes } from "../context/NotesContext";
import NoteCard from "../components/NoteCard";

// Removed props: searchValue, selectedTag, setSelectedTag
const Archive = () => {
  const { notes, toggleArchive, moveToTrash } = useNotes();

  // Filtering is now only by status (archived, not trashed)
  const archivedNotes = notes
    .filter((n) => n.archived && !n.trashed);

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-700">📂 Archived Notes</h1>

      {archivedNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-gray-400 py-20 bg-white rounded-xl shadow-inner mt-4">
          <span className="text-5xl mb-2">📭</span>
          <p className="text-lg">Your archive is empty. Keep things tidy!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {archivedNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onArchive={toggleArchive} 
              onTrash={moveToTrash}     
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Archive;