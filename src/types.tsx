export interface UserProfile {
  id: string;
  nombre: string;
  cedula: string;
  telefono: string;
  saldo_monedero: number;
  rol: 'jugador' | 'admin' | 'recepcionista';
}

export interface Reservation {
  id: string;
  usuario_id: string;
  cancha_tipo: 'tenis' | 'padel';
  cancha_num: number;
  inicio: string;
  fin: string;
  monto_cobrado: number;
  estado: 'confirmada' | 'cancelada';
}

export interface Transaction {
  id: string;
  usuario_id: string;
  tipo: 'recarga' | 'pago_reserva' | 'reembolso';
  monto: number;
  comprobante_url?: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
  createdAt: string;
}
