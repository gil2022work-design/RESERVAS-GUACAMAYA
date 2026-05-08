import { useState } from 'react';
import { Mail, Lock, Check, ChevronRight } from 'lucide-react';
import { useStore } from '@/src/store/useStore';

export const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useStore();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder login
    setUser({
      id: '1',
      nombre: 'Alex G.',
      cedula: '12345678',
      telefono: '+58412000000',
      saldo_monedero: 240.00,
      rol: 'jugador'
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-on-secondary shadow-lg">
          <div className="text-4xl">🎾</div>
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold text-primary tracking-tight">SportFlow</h1>
          <p className="text-on-surface-variant font-medium mt-1">Accede a tu cuenta</p>
        </div>
      </div>

      <form onSubmit={handleLogin} className="w-full max-w-sm bg-surface-container-lowest p-8 rounded-3xl shadow-xl border border-surface-variant space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-on-surface">Correo Electrónico</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-surface border border-outline-variant rounded-xl py-3 pl-12 pr-4 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/30"
                placeholder="tu@email.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-on-surface">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface border border-outline-variant rounded-xl py-3 pl-12 pr-4 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition-all placeholder:text-on-surface-variant/30"
                placeholder="••••••••"
                required
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
           <label className="flex items-center gap-2 cursor-pointer group">
             <div className="w-5 h-5 border border-outline-variant rounded bg-surface flex items-center justify-center group-hover:border-secondary transition-colors">
               <Check className="w-3 h-3 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
             </div>
             <span className="text-xs text-on-surface-variant">Recordarme</span>
           </label>
           <button type="button" className="text-xs font-bold text-secondary">¿Olvidaste tu contraseña?</button>
        </div>

        <button 
          type="submit"
          className="w-full bg-secondary text-on-secondary py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:opacity-90 active:scale-[0.98] transition-all"
        >
          Iniciar Sesión
        </button>
      </form>

      <p className="text-sm text-on-surface-variant">
        ¿No tienes una cuenta? <button className="font-bold text-secondary ml-1">Regístrate</button>
      </p>
    </div>
  );
};
