import React, { useState, useCallback, useMemo } from 'react';
import { Search, Edit, Trash2, Plus } from 'lucide-react';

const NoteList = React.memo(({ notes, onEdit, onDelete, onCreate, searchTerm, onSearchChange }) => {
  const [selectedNote, setSelectedNote] = useState(null);

  const handleEdit = useCallback((note) => {
    setSelectedNote(note);
    onEdit(note);
  }, [onEdit]);

  const handleDelete = useCallback(async (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      await onDelete(noteId);
    }
  }, [onDelete]);

  const formatDate = useCallback((dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }, []);

  const truncateText = useCallback((text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  }, []);

  const handleSearchInputChange = useCallback((e) => {
    onSearchChange(e.target.value);
  }, [onSearchChange]);

  const handleCreateClick = useCallback(() => {
    onCreate();
  }, [onCreate]);

  const handleNoteClick = useCallback((note) => {
    handleEdit(note);
  }, [handleEdit]);

  const handleEditClick = useCallback((e, note) => {
    e.stopPropagation();
    handleEdit(note);
  }, [handleEdit]);

  const handleDeleteClick = useCallback((e, noteId) => {
    e.stopPropagation();
    handleDelete(noteId);
  }, [handleDelete]);

  // Memoized note cards
  const noteCards = useMemo(() => {
    return notes.map((note) => (
      <div
        key={note._id}
        className={`card cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
          selectedNote?._id === note._id ? 'ring-2 ring-primary-500' : ''
        }`}
        onClick={() => handleNoteClick(note)}
      >
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {note.title}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
            {formatDate(note.updatedAt)}
          </p>
        </div>
        
        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4 flex-1">
          {truncateText(note.content)}
        </p>
        
        <div className="flex gap-2 justify-end">
          <button
            onClick={(e) => handleEditClick(e, note)}
            className="btn btn-secondary p-1.5"
            title="Edit note"
          >
            <Edit size={14} />
          </button>
          <button
            onClick={(e) => handleDeleteClick(e, note._id)}
            className="btn btn-danger p-1.5"
            title="Delete note"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    ));
  }, [notes, selectedNote, formatDate, truncateText, handleNoteClick, handleEditClick, handleDeleteClick]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4 gap-4">
        <div className="relative flex-1 max-w-md">
          <Search 
            size={16} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchTerm}
            onChange={handleSearchInputChange}
            className="input pl-10"
            autoComplete="off"
          />
        </div>
        
        <button
          onClick={handleCreateClick}
          className="btn btn-primary"
        >
          <Plus size={16} />
          New Note
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          {searchTerm ? 'No notes found matching your search.' : 'No notes yet. Create your first note!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {noteCards}
        </div>
      )}
    </div>
  );
});

NoteList.displayName = 'NoteList';

export default NoteList; 