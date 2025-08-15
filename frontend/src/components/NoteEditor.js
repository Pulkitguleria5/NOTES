import React, { useState, useEffect } from 'react';
import { Save, X } from 'lucide-react';

const NoteEditor = ({ note, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setLoading(true);
    try {
      await onSave({ title: title.trim(), content: content.trim() });
      if (!note) {
        // Clear form if creating new note
        setTitle('');
        setContent('');
      }
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle('');
      setContent('');
    }
    onCancel();
  };

  return (
    <div className="card mb-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input text-lg font-semibold"
            required
          />
        </div>
        
        <div>
          <textarea
            placeholder="Write your note here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[200px] px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 text-sm font-sans resize-y transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:focus:ring-primary-400"
            required
          />
        </div>
        
        <div className="flex gap-2 justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="btn btn-secondary"
          >
            <X size={16} />
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !title.trim() || !content.trim()}
          >
            <Save size={16} />
            {loading ? 'Saving...' : (note ? 'Update' : 'Save')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NoteEditor; 