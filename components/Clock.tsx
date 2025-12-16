import React from 'react';

interface ClockProps {
  minutesFromStart: number;
}

export const Clock: React.FC<ClockProps> = ({ minutesFromStart }) => {
  const startHour = 7;
  const currentTotalMinutes = (startHour * 60) + minutesFromStart;
  
  const hours = Math.floor(currentTotalMinutes / 60);
  const minutes = Math.floor(currentTotalMinutes % 60);
  
  const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;

  return (
    <div className="text-4xl font-mono font-bold text-slate-800 tracking-wider">
      {formattedTime}
    </div>
  );
};