import { create } from 'zustand';

interface User {
  id: string;
  nombre: string;
  cedula: string;
  telefono: string;
  saldo_monedero: number;
  rol: 'jugador' | 'admin' | 'recepcionista';
}

interface Reservation {
  id: string;
  usuario_id: string;
  cancha_tipo: 'tenis' | 'padel';
  cancha_num: number;
  inicio: string;
  fin: string;
  monto_cobrado: number;
  estado: 'confirmada' | 'cancelada';
}

interface Transaction {
  id: string;
  usuario_id: string;
  tipo: 'recarga' | 'pago_reserva' | 'reembolso';
  monto: number;
  comprobante_url?: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
  createdAt: string;
}

interface AppState {
  user: User | null;
  reservations: Reservation[];
  transactions: Transaction[];
  isLoading: boolean;
  
  setUser: (user: User | null) => void;
  addReservation: (res: Reservation) => void;
  setReservations: (res: Reservation[]) => void;
  setTransactions: (transactions: Transaction[]) => void;
  setLoading: (isLoading: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  reservations: [],
  transactions: [],
  isLoading: false,

  setUser: (user) => set({ user }),
  addReservation: (res) => set((state) => ({ reservations: [...state.reservations, res] })),
  setReservations: (reservations) => set({ reservations }),
  setTransactions: (transactions) => set({ transactions }),
  setLoading: (isLoading) => set({ isLoading }),
}));
