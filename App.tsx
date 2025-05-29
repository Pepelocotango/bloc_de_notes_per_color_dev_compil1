import React, { useState, useEffect, useCallback } from 'react';
import { Note, NoteColor } from './types';
import { NOTE_COLORS, UBUNTU_DARK_GRAY, UBUNTU_MEDIUM_GRAY, UBUNTU_WINDOW_BORDER, COLOR_SORT_ORDER } from './constants';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem('notes-app-data');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  useEffect(() => {
    localStorage.setItem('notes-app-data', JSON.stringify(notes));
  }, [notes]);

  // Solució: tipar explícitament els paràmetres de les funcions de callback
  const addNote = useCallback((content: string, color: NoteColor) => {
    if (content.trim() === '') return;
    const newNote: Note = {
      id: crypto.randomUUID(),
      content,
      color,
      timestamp: Date.now(),
    };
    setNotes((prevNotes: Note[]) => [newNote, ...prevNotes]);
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prevNotes: Note[]) => prevNotes.filter((note: Note) => note.id !== id));
  }, []);

  const updateNoteColor = useCallback((id: string, newColor: NoteColor) => {
    setNotes((prevNotes: Note[]) =>
      prevNotes.map((note: Note) =>
        note.id === id ? { ...note, color: newColor, timestamp: Date.now() } : note
      )
    );
  }, []);

  // Nova funció per modificar el contingut d'una nota
  const updateNoteContent = useCallback((id: string, newContent: string) => {
    setNotes((prevNotes: Note[]) =>
      prevNotes.map((note: Note) =>
        note.id === id ? { ...note, content: newContent, timestamp: Date.now() } : note
      )
    );
  }, []);

  const sortedNotes = React.useMemo(() => {
    return [...notes].sort((a, b) => {
      const colorOrderA = COLOR_SORT_ORDER.indexOf(a.color);
      const colorOrderB = COLOR_SORT_ORDER.indexOf(b.color);

      if (colorOrderA !== colorOrderB) {
        return colorOrderA - colorOrderB;
      }
      return b.timestamp - a.timestamp; // Newest first within the same color
    });
  }, [notes]);

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 bg-gray-900`}>
      <div className={`${UBUNTU_DARK_GRAY} ${UBUNTU_WINDOW_BORDER} w-full max-w-4xl h-[90vh] shadow-2xl rounded-lg border flex flex-col overflow-hidden`}>
        {/* Simulated Title Bar */}
        <div className={`${UBUNTU_MEDIUM_GRAY} text-gray-200 px-4 py-2 text-center font-semibold text-lg border-b ${UBUNTU_WINDOW_BORDER}`}>
          Bloc de Notes per Color (Estil Ubuntu)
        </div>

        {/* Note Form Area */}
        <div className={`p-4 border-b ${UBUNTU_WINDOW_BORDER} ${UBUNTU_DARK_GRAY}`}>
          <NoteForm onAddNote={addNote} />
        </div>

        {/* Notes Area - Single Vertical List */}
        <div className={`flex-grow p-4 overflow-y-auto ${UBUNTU_MEDIUM_GRAY}`}>
          {sortedNotes.length === 0 && (
             <p className="text-gray-400 text-center italic py-4">No hi ha notes.</p>
          )}
          <div className="space-y-3"> {/* Container for note cards */}
            {sortedNotes.map((note: Note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={deleteNote}
                onUpdateColor={updateNoteColor}
                onUpdateContent={updateNoteContent}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;