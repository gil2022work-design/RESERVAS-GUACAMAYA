import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ReservationGrid } from './components/ReservationGrid';
import { WalletScreen } from './components/WalletScreen';
import { LoginScreen } from './components/LoginScreen';
import { useStore } from './store/useStore';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [sportType, setSportType] = useState<'tenis' | 'padel'>('tenis');
  const { user, setUser, setTransactions } = useStore();

  // Mock sessions/transactions
  useEffect(() => {
    if (user && user.id === '1') {
      setTransactions([
        {
          id: '1',
          usuario_id: '1',
          tipo: 'recarga',
          monto: 100,
          estado: 'pendiente',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          usuario_id: '1',
          tipo: 'pago_reserva',
          monto: -45,
          estado: 'aprobada',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        }
      ]);
    }
  }, [user, setTransactions]);

  if (!user) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto max-w-md px-6 pt-4 pb-32">
        {activeTab === 'home' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <section className="space-y-2">
              <h2 className="text-3xl font-display">Buenos días, {user.nombre.split(' ')[0]}</h2>
              <p className="text-on-surface-variant">¿Listo para tu próximo partido?</p>
            </section>
            
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => { setSportType('tenis'); setActiveTab('reserve'); }}
                className="p-6 bg-surface-container rounded-[2rem] border border-surface-variant flex flex-col items-center gap-3 hover:bg-secondary-container transition-all active:scale-95 group"
              >
                <div className="text-5xl group-hover:scale-110 transition-transform">🎾</div>
                <span className="font-bold text-sm">Tenis</span>
              </button>
              <button 
                onClick={() => { setSportType('padel'); setActiveTab('reserve'); }}
                className="p-6 bg-surface-container rounded-[2rem] border border-surface-variant flex flex-col items-center gap-3 hover:bg-secondary-container transition-all active:scale-95 group"
              >
                <div className="text-5xl group-hover:scale-110 transition-transform">🏸</div>
                <span className="font-bold text-sm">Pádel</span>
              </button>
            </div>

            {/* Announcements/Info */}
            <section className="space-y-4">
              <h3 className="text-lg font-display">Comunicados</h3>
              <div className="bg-surface-container rounded-2xl overflow-hidden border border-surface-variant">
                <img 
                  src="https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=800" 
                  alt="Club announcement"
                  className="w-full h-32 object-cover"
                />
                <div className="p-4 space-y-2">
                  <p className="font-bold text-sm">Nueva iluminación LED</p>
                  <p className="text-xs text-on-surface-variant">Hemos actualizado todas nuestras canchas de tenis con iluminación de alta gama.</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'reserve' && (
           <div className="space-y-6">
              <section className="flex flex-col gap-2">
                <h2 className="text-3xl font-display">Reservar</h2>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSportType('tenis')}
                    className={cn("px-4 py-1.5 rounded-full text-xs font-bold border transition-all", sportType === 'tenis' ? "bg-secondary text-on-secondary border-secondary" : "bg-surface border-outline-variant text-on-surface-variant")}
                  >
                    Tenis
                  </button>
                  <button 
                    onClick={() => setSportType('padel')}
                    className={cn("px-4 py-1.5 rounded-full text-xs font-bold border transition-all", sportType === 'padel' ? "bg-secondary text-on-secondary border-secondary" : "bg-surface border-outline-variant text-on-surface-variant")}
                  >
                    Pádel
                  </button>
                </div>
              </section>
              <ReservationGrid type={sportType} />
           </div>
        )}

        {activeTab === 'wallet' && <WalletScreen />}

        {activeTab === 'profile' && (
           <div className="space-y-6 animate-in fade-in duration-500">
             <h2 className="text-3xl font-display">Mi Perfil</h2>
             <div className="bg-surface-container rounded-2xl border border-surface-variant p-6 space-y-4">
                <div className="flex items-center gap-4 border-b border-surface-variant pb-4">
                  <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-4xl">👨‍💻</div>
                  <div>
                    <p className="text-xl font-bold">{user.nombre}</p>
                    <p className="text-xs text-on-surface-variant">C.I: {user.cedula}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 hover:bg-surface-variant rounded-xl transition-colors font-medium">Cambiar Contraseña</button>
                  <button 
                    onClick={() => setUser(null)}
                    className="w-full text-left p-3 hover:bg-surface-variant rounded-xl transition-colors font-medium text-error"
                  >
                    Cerrar Sesión
                  </button>
                </div>
             </div>
           </div>
        )}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
