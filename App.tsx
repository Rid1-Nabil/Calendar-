import React, { useState, useEffect, useCallback } from 'react';
import Calendar from './components/Calendar';
import { Notes } from './types';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date('2025-01-01T12:00:00Z'));
  const [notes, setNotes] = useState<Notes>({});

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem('calendar-notes');
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      }
    } catch (error) {
      console.error("Failed to load notes from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('calendar-notes', JSON.stringify(notes));
    } catch (error) {
      console.error("Failed to save notes to localStorage", error);
    }
  }, [notes]);

  const handleNoteChange = useCallback((date: Date, note: string) => {
    const dateKey = date.toISOString().split('T')[0];
    setNotes(prevNotes => {
      const newNotes = { ...prevNotes };
      if (note.trim()) {
        newNotes[dateKey] = note;
      } else {
        delete newNotes[dateKey];
      }
      return newNotes;
    });
  }, []);

  const handleNavigate = (direction: 'prev' | 'next') => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setDate(1); // Avoids issues with month lengths
      newDate.setMonth(prevDate.getMonth() + (direction === 'prev' ? -1 : 1));

      // Constrain navigation between 2025 and 2030
      if (newDate.getFullYear() < 2025 || newDate.getFullYear() > 2030) {
        return prevDate;
      }
      if (newDate.getFullYear() === 2030 && newDate.getMonth() > 11) {
        return prevDate;
      }

      return newDate;
    });
  };

  const isPrevDisabled = currentDate.getFullYear() <= 2025 && currentDate.getMonth() === 0;
  const isNextDisabled = currentDate.getFullYear() >= 2030 && currentDate.getMonth() === 11;

  return (
    <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200 p-4 sm:p-6 lg:p-8">
      <main className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Calendar Notes</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Type directly into a day to add or edit a note. Calendar is available from 2025 to 2030.</p>
        </header>
        
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-4 sm:p-6">
          <Calendar
            currentDate={currentDate}
            notes={notes}
            onNoteChange={handleNoteChange}
            onNavigate={handleNavigate}
            isPrevDisabled={isPrevDisabled}
            isNextDisabled={isNextDisabled}
          />
        </div>
      </main>
    </div>
  );
};

export default App;