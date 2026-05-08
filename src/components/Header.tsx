import { Bell } from 'lucide-react';
import { useStore } from '@/src/store/useStore';

export const Header = () => {
  const { user } = useStore();
  
  return (
    <header className="bg-background flex justify-between items-center px-6 w-full h-16 sticky top-0 z-40 border-b border-surface-variant/50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-variant">
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.nombre || 'Guest'}`} 
            alt="User avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-xl font-display font-bold text-primary">SportFlow</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="px-3 py-1.5 rounded-full bg-surface-container-low border border-surface-variant flex items-center gap-2">
          <span className="text-xs font-bold text-on-surface">
            ${user?.saldo_monedero?.toFixed(2) || '0.00'}
          </span>
        </div>
        <button className="text-on-surface-variant">
          <Bell className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
