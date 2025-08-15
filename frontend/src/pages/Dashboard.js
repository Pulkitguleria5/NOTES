import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import NoteList from '../components/NoteList';
import NoteEditor from '../components/NoteEditor';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showEditor, setShowEditor] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  // Fetch notes with error handling
  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/notes');
      setNotes(response.data);
      setError('');
    } catch (error) {
      console.error('Error fetching notes:', error);
      setError('Failed to load notes');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load notes on component mount
  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Memoized filtered notes - local filtering instead of API calls
  const filteredNotes = useMemo(() => {
    if (!searchTerm.trim()) return notes;
    const searchLower = searchTerm.toLowerCase();
    return notes.filter(note => 
      note.title.toLowerCase().includes(searchLower) ||
      note.content.toLowerCase().includes(searchLower)
    );
  }, [notes, searchTerm]);

  // Handle search input change - simple state update
  const handleSearchChange = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  // Create new note
  const handleCreateNote = useCallback(() => {
    setEditingNote(null);
    setShowEditor(true);
  }, []);

  // Edit existing note
  const handleEditNote = useCallback((note) => {
    setEditingNote(note);
    setShowEditor(true);
  }, []);

  // Save note (create or update)
  const handleSaveNote = useCallback(async (noteData) => {
    try {
      if (editingNote) {
        // Update existing note
        const response = await axios.put(`/api/notes/${editingNote._id}`, noteData);
        setNotes(prevNotes => prevNotes.map(note => 
          note._id === editingNote._id ? response.data : note
        ));
      } else {
        // Create new note
        const response = await axios.post('/api/notes', noteData);
        setNotes(prevNotes => [response.data, ...prevNotes]);
      }
      
      setShowEditor(false);
      setEditingNote(null);
    } catch (error) {
      console.error('Error saving note:', error);
      throw error;
    }
  }, [editingNote]);

  // Delete note
  const handleDeleteNote = useCallback(async (noteId) => {
    try {
      await axios.delete(`/api/notes/${noteId}`);
      setNotes(prevNotes => prevNotes.filter(note => note._id !== noteId));
    } catch (error) {
      console.error('Error deleting note:', error);
      setError('Failed to delete note');
    }
  }, []);

  // Cancel editing
  const handleCancelEdit = useCallback(() => {
    setShowEditor(false);
    setEditingNote(null);
  }, []);

  if (loading && notes.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[50vh] text-gray-500 dark:text-gray-400">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2">Loading notes...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      {error && (
        <div className="bg-red-600 text-white p-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      {showEditor ? (
        <NoteEditor
          note={editingNote}
          onSave={handleSaveNote}
          onCancel={handleCancelEdit}
        />
      ) : (
        <NoteList
          notes={filteredNotes}
          onEdit={handleEditNote}
          onDelete={handleDeleteNote}
          onCreate={handleCreateNote}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
        />
      )}
    </div>
  );
};

export default Dashboard; 