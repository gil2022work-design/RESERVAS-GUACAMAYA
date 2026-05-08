import { useState } from 'react';
import { Upload, Payment, CreditCard, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { useStore } from '@/src/store/useStore';
import { cn } from '@/src/lib/utils';

export const WalletScreen = () => {
  const { user, transactions } = useStore();
  const [monto, setMonto] = useState('');
  const [banco, setBanco] = useState('');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Balance Card */}
      <section>
        <div className="bg-surface-container-lowest rounded-[1.5rem] p-8 shadow-sm border border-surface-variant relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity">
             <CreditCard className="w-48 h-48 text-secondary" />
          </div>
          <h2 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant mb-2">Saldo Disponible</h2>
          <div className="text-4xl font-display font-bold text-secondary tracking-tight">
            ${user?.saldo_monedero?.toFixed(2) || '0.00'}
          </div>
          <div className="text-xs text-on-surface-variant mt-4 flex items-center gap-2">
            <Clock className="w-3 h-3" />
            Actualizado hace un momento
          </div>
        </div>

        {/* Refund Policy Note */}
        <div className="mt-4 bg-secondary/5 border border-secondary/20 rounded-xl p-4 flex items-start gap-3">
          <Clock className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-secondary">Política de Reembolso</p>
            <p className="text-[10px] text-on-surface-variant">Cancelaciones con más de 2h de antelación se reembolsan automáticamente.</p>
          </div>
        </div>
      </section>

      {/* Report Payment Form */}
      <section className="space-y-4">
        <h3 className="text-xl font-display">Reportar Pago</h3>
        <div className="bg-surface-container-lowest rounded-[1.5rem] p-6 shadow-sm border border-surface-variant space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-on-surface">Monto</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">$</span>
                <input 
                  type="number"
                  value={monto}
                  onChange={(e) => setMonto(e.target.value)}
                  className="w-full bg-surface border border-outline-variant rounded-xl py-3 pl-8 pr-4 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition-all"
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-on-surface">Banco</label>
              <select 
                value={banco}
                onChange={(e) => setBanco(e.target.value)}
                className="w-full bg-surface border border-outline-variant rounded-xl py-3 px-4 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition-all appearance-none"
              >
                <option value="">Seleccionar...</option>
                <option value="zelle">Zelle</option>
                <option value="pagomovil">Pago Móvil</option>
                <option value="transfer">Transferencia</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-on-surface">Comprobante</label>
            <div className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-surface-container-low transition-colors group">
              <div className="w-12 h-12 bg-surface-variant rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Upload className="w-6 h-6 text-on-surface-variant" />
              </div>
              <p className="font-bold text-xs">Toca para seleccionar</p>
              <p className="text-[10px] text-on-surface-variant mt-1">JPG, PNG o PDF (Máx 5MB)</p>
            </div>
          </div>

          <button className="w-full bg-secondary text-on-secondary py-4 rounded-xl font-bold shadow-md hover:opacity-90 active:scale-95 transition-all">
            Enviar Reporte
          </button>
        </div>
      </section>

      {/* History */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="text-xl font-display">Movimientos</h3>
          <button className="text-xs font-bold text-secondary uppercase tracking-wider">Ver Todos</button>
        </div>
        
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div key={tx.id} className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-surface-variant flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center",
                  tx.tipo === 'recarga' ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"
                )}>
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm capitalize">{tx.tipo} {tx.comprobante_url ? 'Digital' : ''}</p>
                  <p className="text-[10px] text-on-surface-variant">{format(new Date(tx.createdAt), 'dd MMM, HH:mm', { locale: es })}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn("font-bold text-sm", tx.monto > 0 ? "text-secondary" : "text-primary")}>
                  {tx.monto > 0 ? '+' : ''}${Math.abs(tx.monto).toFixed(2)}
                </p>
                <div className={cn(
                  "text-[8px] uppercase font-extrabold px-2 py-0.5 rounded-full mt-1 inline-block",
                  tx.estado === 'aprobada' ? "bg-green-100 text-green-700" :
                  tx.estado === 'pendiente' ? "bg-surface-variant text-on-surface-variant" : "bg-red-100 text-red-700"
                )}>
                  {tx.estado}
                </div>
              </div>
            </div>
          ))}
          
          {transactions.length === 0 && (
             <p className="text-center text-xs text-on-surface-variant py-8 italic">No hay movimientos recientes</p>
          )}
        </div>
      </section>
    </div>
  );
};
