import { useState } from 'react';
import { format, addDays, startOfDay, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useStore } from '@/src/store/useStore';

interface Slot {
  time: string;
  isBooked: boolean;
  court: number;
}

export const ReservationGrid = ({ type }: { type: 'tenis' | 'padel' }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlots, setSelectedSlots] = useState<{ time: string; court: number }[]>([]);
  const { user } = useStore();

  const days = Array.from({ length: 30 }, (_, i) => addDays(startOfDay(new Date()), i));
  const times = Array.from({ length: 16 }, (_, i) => {
    const hour = i + 6;
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const courtsCount = type === 'tenis' ? 6 : 8;

  const toggleSlot = (time: string, court: number) => {
    const isSelected = selectedSlots.find(s => s.time === time && s.court === court);
    if (isSelected) {
      setSelectedSlots(selectedSlots.filter(s => !(s.time === time && s.court === court)));
    } else {
      if (selectedSlots.length >= 2) return; // Limit to 2 hours
      setSelectedSlots([...selectedSlots, { time, court }]);
    }
  };

  const totalCost = selectedSlots.length * (type === 'tenis' ? 45 : 30);

  return (
    <div className="space-y-6">
      {/* Date Selector */}
      <div className="flex overflow-x-auto no-scrollbar gap-3 -mx-6 px-6 py-2">
        {days.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          return (
            <button
              key={day.toISOString()}
              onClick={() => setSelectedDate(day)}
              className={cn(
                "flex-none flex flex-col items-center justify-center w-[72px] h-[90px] rounded-xl transition-all",
                isSelected 
                  ? "bg-secondary text-on-secondary shadow-md scale-105" 
                  : "bg-surface-container-low text-on-surface border border-surface-variant/50 hover:bg-surface-variant/30"
              )}
            >
              <span className={cn("text-[10px] uppercase font-bold", isSelected ? "opacity-80" : "text-on-surface-variant")}>
                {format(day, 'eee', { locale: es })}
              </span>
              <span className="text-2xl font-display mt-1">{format(day, 'd')}</span>
            </button>
          );
        })}
      </div>

      {/* Grid Container */}
      <div className="bg-surface-bright rounded-[1.5rem] p-4 shadow-sm border border-surface-container overflow-x-auto no-scrollbar">
        <div className="min-w-[600px]">
          <div className="grid grid-cols-[3rem_repeat(6,1fr)] gap-x-2 gap-y-2">
            {/* Header */}
            <div />
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="text-center text-[10px] uppercase font-bold text-on-surface-variant pb-2 border-b border-surface-container">
                Cancha {i + 1}
              </div>
            ))}

            {/* Rows */}
            {times.map((time) => (
              <div key={time} className="contents">
                <div className="flex items-center justify-end pr-2 text-[10px] font-bold text-on-surface-variant">
                  {time}
                </div>
                {Array.from({ length: 6 }).map((_, i) => {
                  const court = i + 1;
                  const isSelected = selectedSlots.find(s => s.time === time && s.court === court);
                  const isBooked = Math.random() > 0.8; // Mock booked slots

                  return (
                    <button
                      key={`${time}-${court}`}
                      disabled={isBooked}
                      onClick={() => toggleSlot(time, court)}
                      className={cn(
                        "h-12 rounded-lg text-[10px] font-bold transition-all border",
                        isBooked 
                          ? "bg-surface-variant text-on-surface-variant border-transparent opacity-40 cursor-not-allowed"
                          : isSelected
                            ? "bg-secondary text-on-secondary border-transparent shadow-sm"
                            : "bg-surface border-secondary/20 text-secondary hover:bg-secondary/5"
                      )}
                    >
                      {isBooked ? 'Ocupado' : isSelected ? 'Seleccionado' : 'Disponible'}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary sticky-style (but inside) */}
      {selectedSlots.length > 0 && (
        <div className="p-4 bg-surface-container-highest rounded-2xl border border-surface-variant flex justify-between items-center shadow-lg animate-in fade-in slide-in-from-bottom-4">
          <div>
            <p className="text-[10px] uppercase font-bold text-on-surface-variant">Total ({selectedSlots.length} horas)</p>
            <p className="text-xl font-display font-bold text-on-surface">${totalCost.toFixed(2)}</p>
          </div>
          <button className="bg-secondary text-on-secondary px-6 py-3 rounded-xl font-bold shadow-sm hover:opacity-90 active:scale-95 transition-all">
            Confirmar Reserva
          </button>
        </div>
      )}
    </div>
  );
};
