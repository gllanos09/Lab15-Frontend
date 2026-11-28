'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Usuario } from '@/types/product';

interface AuthContextType {
  usuario: Usuario | null;
  token: string | null;
  cargando: boolean;
  login: (token: string, usuario: Usuario) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  usuario: null,
  token: null,
  cargando: true,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);
  const router = useRouter();

  // Al montar se recupera la sesion guardada en el navegador.
  // localStorage solo existe en el cliente, por eso la lectura va en un efecto.
  useEffect(() => {
    const t = localStorage.getItem('token');
    const u = localStorage.getItem('usuario');
    if (t && u) {
      /* eslint-disable-next-line react-hooks/set-state-in-effect */
      setToken(t);
      setUsuario(JSON.parse(u));
    }
    setCargando(false);
  }, []);

  const login = (nuevoToken: string, nuevoUsuario: Usuario) => {
    localStorage.setItem('token', nuevoToken);
    localStorage.setItem('usuario', JSON.stringify(nuevoUsuario));
    // El middleware lee estas cookies para proteger las rutas
    document.cookie = `token=${nuevoToken}; path=/; max-age=7200; SameSite=Lax`;
    document.cookie = `rol=${nuevoUsuario.rol}; path=/; max-age=7200; SameSite=Lax`;
    setToken(nuevoToken);
    setUsuario(nuevoUsuario);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    document.cookie = 'token=; path=/; max-age=0';
    document.cookie = 'rol=; path=/; max-age=0';
    setToken(null);
    setUsuario(null);
    router.push('/login');
    router.refresh();
  };

  return (
    <AuthContext.Provider value={{ usuario, token, cargando, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
