import { Home, Calendar, Wallet, User, Trophy } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  onClick: () => void;
}

const NavItem = ({ icon: Icon, label, isActive, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex flex-col items-center justify-center w-16 h-14 rounded-lg transition-all duration-200 relative group",
      isActive ? "text-secondary font-bold scale-105" : "text-on-surface-variant hover:bg-surface-variant/50"
    )}
  >
    <Icon className={cn("w-6 h-6 mb-1", isActive && "fill-secondary/10")} />
    <span className="text-[10px] uppercase font-bold tracking-wider">{label}</span>
    {isActive && (
      <div className="absolute -bottom-1 w-1 h-1 bg-secondary rounded-full" />
    )}
  </button>
);

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-safe bg-surface-container shadow-[0_-8px_32px_rgba(44,62,80,0.08)] border-t border-surface-variant backdrop-blur-md bg-opacity-95">
      <NavItem icon={Home} label="Inicio" isActive={activeTab === 'home'} onClick={() => onTabChange('home')} />
      <NavItem icon={Trophy} label="Reservar" isActive={activeTab === 'reserve'} onClick={() => onTabChange('reserve')} />
      <NavItem icon={Wallet} label="Wallet" isActive={activeTab === 'wallet'} onClick={() => onTabChange('wallet')} />
      <NavItem icon={User} label="Perfil" isActive={activeTab === 'profile'} onClick={() => onTabChange('profile')} />
    </nav>
  );
};
