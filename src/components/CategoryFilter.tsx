'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Category } from '@/types/product';

export default function CategoryFilter({ categorias }: { categorias: Category[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activa = searchParams.get('categoria');

  const filtrar = (id: number | null) => {
    router.push(id ? `/?categoria=${id}` : '/');
  };

  const base = 'px-4 py-2 rounded-full text-sm border transition-colors';
  const activo = 'bg-gray-900 text-white border-gray-900';
  const inactivo = 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50';

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      <button
        onClick={() => filtrar(null)}
        className={`${base} ${!activa ? activo : inactivo}`}
      >
        Todas
      </button>
      {categorias.map((categoria) => (
        <button
          key={categoria.id}
          onClick={() => filtrar(categoria.id)}
          className={`${base} ${activa === String(categoria.id) ? activo : inactivo}`}
        >
          {categoria.nombre}
        </button>
      ))}
    </div>
  );
}
