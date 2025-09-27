import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout'; // Adjust path if needed
import Notes from './pages/Notes';     // Adjust path if needed
import Archive from './pages/Archive'; // Adjust path if needed
import Trash from './pages/Trash';     // Adjust path if needed
import NoteDetail from './pages/NoteDetail'; // Adjust path if needed
import { NotesProvider, useNotes } from './context/NotesContext';

// This is a wrapper component to provide the context needed for useNotes
const AppContent = () => {
    const { notes } = useNotes();
    const [searchValue, setSearchValue] = useState('');
    const [selectedTag, setSelectedTag] = useState('');

    // --- LOGIC TO GATHER ALL UNIQUE TAGS ---
    const allTags = useMemo(() => {
        const tags = new Set();
        notes.forEach(note => {
            note.tags?.forEach(tag => tags.add(tag));
        });
        return Array.from(tags).sort();
    }, [notes]);
    // --- END TAG LOGIC ---

    // Props bundle for easy passing to the pages
    const filterProps = { searchValue, setSearchValue, selectedTag, setSelectedTag };

    return (
        <Router>
            <Layout {...filterProps} allTags={allTags}>
                <Routes>
                    {/* The main notes page */}
                    <Route 
                        path="/" 
                        element={<Notes {...filterProps} />} 
                    />
                    
                    {/* The archive page */}
                    <Route 
                        path="/archive" 
                        element={<Archive {...filterProps} />} 
                    />
                    
                    {/* The trash page */}
                    <Route 
                        path="/trash" 
                        element={<Trash {...filterProps} />} 
                    />
                    
                    {/* Detail page (does not need filter props) */}
                    <Route 
                        path="/note/:id" 
                        element={<NoteDetail />} 
                    />
                </Routes>
            </Layout>
        </Router>
    );
};

// Main App component wrapping everything with the provider
const App = () => (
    <NotesProvider>
        <AppContent />
    </NotesProvider>
);

export default App;