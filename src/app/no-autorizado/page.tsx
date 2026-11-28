import Link from 'next/link';

export default function NoAutorizadoPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <div className="bg-white border border-gray-200 rounded-lg p-10">
        <h1 className="text-5xl font-bold text-gray-900 mb-3">403</h1>
        <p className="text-gray-600 mb-6">
          Tu rol no tiene permisos para acceder a esta página.
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors"
        >
          Volver al catálogo
        </Link>
      </div>
    </div>
  );
}
