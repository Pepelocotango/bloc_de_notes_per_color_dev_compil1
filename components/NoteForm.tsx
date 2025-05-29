
import React, { useState } from 'react';
import { NoteColor } from '../types'; // Corrected import
import { NOTE_COLORS, UBUNTU_ORANGE } from '../constants';

interface NoteFormProps {
  onAddNote: (content: string, color: NoteColor) => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ onAddNote }) => {
  const [content, setContent] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<NoteColor>(NoteColor.GREEN);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onAddNote(content, selectedColor);
      setContent(''); // Reset content after adding
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Escriu la teva nota aquí..."
        rows={3}
        className="w-full p-3 bg-gray-700 text-gray-100 border border-gray-600 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors"
      />
      <div className="flex items-center justify-between">
        <div className="flex space-x-3">
          {(Object.keys(NoteColor) as Array<keyof typeof NoteColor>).map((key) => {
            const colorValue = NoteColor[key];
            return (
              <label key={colorValue} className="flex items-center space-x-1 cursor-pointer">
                <input
                  type="radio"
                  name="noteColor"
                  value={colorValue}
                  checked={selectedColor === colorValue}
                  onChange={() => setSelectedColor(colorValue)}
                  className={`form-radio h-5 w-5 ${NOTE_COLORS[colorValue].border.replace('border-', 'accent-')} transition-colors`}
                />
                <span className={`${NOTE_COLORS[colorValue].text} font-medium`}>{NOTE_COLORS[colorValue].name}</span>
              </label>
            );
          })}
        </div>
        <button
          type="submit"
          className={`${UBUNTU_ORANGE} text-white font-semibold py-2 px-6 rounded-md hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-opacity-75`}
        >
          Afegir Nota
        </button>
      </div>
    </form>
  );
};

export default NoteForm;