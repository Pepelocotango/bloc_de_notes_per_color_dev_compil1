import React, { useState, ChangeEvent } from 'react';
import { Note, NoteColor } from '../types';
import { NOTE_COLORS, COLOR_SORT_ORDER } from '../constants';
import TrashIcon from './icons/TrashIcon';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onUpdateColor: (id: string, newColor: NoteColor) => void;
  onUpdateContent: (id: string, newContent: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onUpdateColor, onUpdateContent }) => {
  const colorTheme = NOTE_COLORS[note.color];
  const availableColors = COLOR_SORT_ORDER;

  // Mode edició
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(note.content);

  const handleEdit = () => {
    setIsEditing(true);
    setEditContent(note.content);
  };

  const handleSave = () => {
    if (editContent.trim() !== '') {
      onUpdateContent(note.id, editContent);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditContent(note.content);
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setEditContent(e.target.value);
  };

  return (
    <div className={`p-4 rounded-lg shadow-md ${colorTheme.bg} ${colorTheme.text} border ${colorTheme.border} flex flex-col justify-between min-h-[100px]`}>
      {isEditing ? (
        <>
          <textarea
            className="w-full p-2 rounded bg-gray-800 text-gray-100 border border-gray-600 mb-2"
            value={editContent}
            onChange={handleChange}
            rows={3}
            autoFocus
          />
          <div className="flex space-x-2 mb-2">
            <button onClick={handleSave} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">Desa</button>
            <button onClick={handleCancel} className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700">Cancel·la</button>
          </div>
        </>
      ) : (
        <p className="whitespace-pre-wrap break-words text-sm mb-2 flex-grow">{note.content}</p>
      )}
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
        <div className="flex items-center space-x-1.5">
          {availableColors.map(colorKey => (
            <button
              key={colorKey}
              aria-label={`Canviar a color ${NOTE_COLORS[colorKey].name}`}
              title={`Canviar a color ${NOTE_COLORS[colorKey].name}`}
              onClick={() => onUpdateColor(note.id, colorKey)}
              className={`w-5 h-5 rounded-full ${NOTE_COLORS[colorKey].bg} border-2 ${note.color === colorKey ? 'border-white' : 'border-transparent'} hover:opacity-80 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-current focus:ring-white/70`}
            />
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs opacity-75">
            {new Date(note.timestamp).toLocaleString('ca-ES', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </span>
          <button
            onClick={handleEdit}
            aria-label="Edita nota"
            className="p-1.5 rounded-full hover:bg-black/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(note.id)}
            aria-label="Eliminar nota"
            className={`p-1.5 rounded-full hover:bg-black/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50`}
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;