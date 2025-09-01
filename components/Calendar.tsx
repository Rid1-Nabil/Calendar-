import React from 'react';
import { Notes } from '../types';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

interface CalendarProps {
  currentDate: Date;
  notes: Notes;
  onNoteChange: (date: Date, note: string) => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  isPrevDisabled: boolean;
  isNextDisabled: boolean;
}

const Calendar: React.FC<CalendarProps> = ({ currentDate, notes, onNoteChange, onNavigate, isPrevDisabled, isNextDisabled }) => {
  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  const isSameDay = (d1: Date, d2: Date) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const renderHeader = () => (
    <div className="flex items-center justify-between mb-4">
      <button
        onClick={() => onNavigate('prev')}
        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Previous month"
        disabled={isPrevDisabled}
      >
        <ChevronLeftIcon />
      </button>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
      </h2>
      <button
        onClick={() => onNavigate('next')}
        className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Next month"
        disabled={isNextDisabled}
      >
        <ChevronRightIcon />
      </button>
    </div>
  );

  const renderDaysOfWeek = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <div className="grid grid-cols-7">
        {days.map(day => (
          <div key={day} className="py-2 text-center text-sm font-medium text-slate-500 dark:text-slate-400 border-t border-l border-b border-slate-200 dark:border-slate-700">
            {day}
          </div>
        ))}
        {/* Right border for the last day header */}
        <div className="border-t border-r border-b border-slate-200 dark:border-slate-700" style={{ marginLeft: '-1px' }}></div>
      </div>
    );
  };

  const renderCells = () => {
    const cells = [];
    // Add empty cells for days before the start of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(<div key={`empty-${i}`} className="border-t border-l border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"></div>);
    }

    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateKey = date.toISOString().split('T')[0];
      const note = notes[dateKey] || '';
      const isToday = isSameDay(date, today);

      const dayNumberClasses = [
        'flex items-center justify-center h-8 w-8 rounded-full text-sm',
        isToday ? 'bg-sky-500 text-white font-semibold' : 'dark:text-slate-200',
      ].join(' ');

      // Determine border classes. Add right border to Saturday.
      const isSaturday = (firstDayOfMonth + day - 1) % 7 === 6;
      const borderClasses = `border-t border-l ${isSaturday ? 'border-r' : ''} border-slate-200 dark:border-slate-700`;

      cells.push(
        <div 
          key={day} 
          className={`relative flex flex-col p-2 ${borderClasses} aspect-square`}
        >
          <div className="flex justify-end">
            <div className={dayNumberClasses}>
              {day}
            </div>
          </div>
          <textarea
            value={note}
            onChange={(e) => onNoteChange(date, e.target.value)}
            placeholder="Add note..."
            className="flex-grow w-full bg-transparent text-xs p-1 mt-1 resize-none focus:outline-none focus:ring-1 focus:ring-sky-500 rounded-md dark:text-slate-300 placeholder-slate-500"
            aria-label={`Note for ${date.toLocaleDateString()}`}
          />
        </div>
      );
    }

    return (
      <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-700">
        {cells}
      </div>
    );
  };

  return (
    <div>
      {renderHeader()}
      {renderDaysOfWeek()}
      {renderCells()}
    </div>
  );
};

export default Calendar;