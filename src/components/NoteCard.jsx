import React from "react";
import { useNavigate } from "react-router-dom";

// Removed props: onTagClick
const NoteCard = ({ note, onClick, onPin, onArchive, onTrash }) => {
  const navigate = useNavigate();
  
  const defaultOnClick = onClick || (() => navigate(`/note/${note.id}`));

  return (
    <div
      className="bg-white p-5 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 cursor-pointer border-t-4 border-transparent hover:border-blue-400 relative group flex flex-col justify-between h-full"
      onClick={defaultOnClick}
    >
      {/* Optional Pin Icon */}
      {note.pinned && (
        <span className="absolute top-3 right-3 text-yellow-500 text-2xl" title="Pinned">
          📍
        </span>
      )}

      <div>
        <h2 className="font-extrabold text-xl mb-2 text-gray-800 line-clamp-2">
          {note.title || "Untitled"}
        </h2>
        <p className="text-gray-600 text-sm line-clamp-4 min-h-[4rem]">{note.content}</p>
      </div>
      
      {/* Tags section removed */}

      {/* Action Buttons: Use a visible-on-hover effect for a cleaner look */}
      {(onPin || onArchive || onTrash) && (
        <div 
          className="flex gap-1 mt-4 justify-end opacity-0 group-hover:opacity-100 transition duration-300 pt-3 border-t border-gray-100" // Added border-top for separation
          onClick={(e) => e.stopPropagation()} 
        >
          {onPin && (
            <button
              onClick={() => onPin(note.id)}
              className={`p-1.5 rounded-full text-base transition duration-200 ${
                note.pinned 
                  ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' 
                  : 'text-gray-400 hover:text-yellow-500 hover:bg-gray-100'
              }`}
              title={note.pinned ? "Unpin Note" : "Pin Note"}
            >
              {note.pinned ? '📌' : '📍'}
            </button>
          )}

          {onArchive && (
            <button
              onClick={() => onArchive(note.id)}
              className="p-1.5 rounded-full text-gray-500 hover:text-green-600 hover:bg-green-50 transition duration-200"
              title={note.archived ? "Unarchive Note" : "Archive Note"}
            >
              📦
            </button>
          )}

          {onTrash && (
            <button
              onClick={() => onTrash(note.id)}
              className="p-1.5 rounded-full text-gray-500 hover:text-red-600 hover:bg-red-50 transition duration-200"
              title="Move to Trash"
            >
              🗑️
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default NoteCard;