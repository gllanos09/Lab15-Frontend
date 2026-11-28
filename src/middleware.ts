import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'marketplace_dawa_s15_secret'
);

// Matriz de rutas por rol
const RUTAS_POR_ROL: Record<string, RegExp[]> = {
  CUSTOMER: [/^\/$/, /^\/products\/[^/]+$/],
  ADMIN: [/^\/$/, /^\/products\/[^/]+$/, /^\/admin$/],
};

const RUTAS_PUBLICAS = ['/login', '/register'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;

  let rol: string | null = null;
  if (token) {
    try {
      const { payload } = await jwtVerify(token, SECRET);
      rol = payload.rol as string;
    } catch {
      rol = null;
    }
  }

  // Usuario autenticado que entra a login o registro va al catalogo
  if (RUTAS_PUBLICAS.includes(pathname)) {
    return rol ? NextResponse.redirect(new URL('/', request.url)) : NextResponse.next();
  }

  // Sin sesion valida: a la pagina de inicio de sesion
  if (!rol) {
    const url = new URL('/login', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  // Con sesion: se valida que el rol tenga permitida la ruta
  const permitidas = RUTAS_POR_ROL[rol] || [];
  const autorizado = permitidas.some((patron) => patron.test(pathname));

  if (!autorizado) {
    return NextResponse.redirect(new URL('/no-autorizado', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|no-autorizado|.*\.png$).*)'],
};
