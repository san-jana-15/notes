import React, { createContext, useContext, useState, useEffect } from "react";

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => setNotes((prev) => [...prev, note]);

  const togglePin = (id) =>
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );

  const toggleArchive = (id) =>
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, archived: !n.archived, pinned: false } : n
      )
    );

  const moveToTrash = (id) =>
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, trashed: true, archived: false, pinned: false } : n
      )
    );

  const restoreFromTrash = (id) =>
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, trashed: false } : n))
    );

  const deleteNotePermanently = (id) =>
    setNotes((prev) => prev.filter((n) => n.id !== id));

  return (
    <NotesContext.Provider
      value={{
        notes,
        addNote,
        togglePin,
        toggleArchive,
        moveToTrash,
        restoreFromTrash,
        deleteNotePermanently,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);
