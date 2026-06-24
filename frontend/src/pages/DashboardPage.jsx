import { useEffect, useState } from 'react';
import api from '../services/api';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalEquipos: 0,
    equiposDisponibles: 0,
    equiposPrestados: 0,
    equiposMantenimiento: 0,
    equiposBaja: 0,
    totalPrestamos: 0,
    areaMasSolicitante: 'Sin datos'
  });

  const [prestamos, setPrestamos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/Dashboard'),
      api.get('/Prestamos')
    ])
      .then(([dashRes, prestamosRes]) => {
        setStats(dashRes.data);
        // Solo los 5 más recientes
        const recientes = [...prestamosRes.data]
          .sort((a, b) => new Date(b.fechaPrestamo) - new Date(a.fechaPrestamo))
          .slice(0, 5);
        setPrestamos(recientes);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error al traer datos:", err);
        setLoading(false);
      });
  }, []);

  const formatFecha = (fecha) =>
    new Date(fecha).toLocaleDateString('es-PE', {
      day: '2-digit', month: '2-digit', year: 'numeric'
    });

  const renderEstado = (devuelto) =>
    devuelto ? (
      <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full">
        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
        Devuelto
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
        En Préstamo
      </span>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Panel de Control</h2>
        <p className="text-gray-500 mt-1">Resumen general del sistema de préstamos</p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-indigo-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V9l-6-6z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Equipos</p>
            <p className="text-3xl font-bold text-gray-800">{stats.totalEquipos}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-green-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Disponibles</p>
            <p className="text-3xl font-bold text-green-600">{stats.equiposDisponibles}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-blue-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">En Préstamo</p>
            <p className="text-3xl font-bold text-blue-600">{stats.equiposPrestados}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-orange-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 3a9 9 0 100 18A9 9 0 0012 3z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">En Mantenimiento</p>
            <p className="text-3xl font-bold text-orange-500">{stats.equiposMantenimiento}</p>
          </div>
        </div>

      </div>

      {/* Área top + métricas extra */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">

        <div className="sm:col-span-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-6 shadow-md">
          <p className="text-sm text-indigo-100 mb-1">Área con más préstamos</p>
          <p className="text-2xl font-bold">
            {loading ? <span className="animate-pulse">Cargando...</span> : stats.areaMasSolicitante}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Préstamos</p>
            <p className="text-3xl font-bold text-purple-600">{stats.totalPrestamos}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
          <div className="bg-red-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Equipos de Baja</p>
            <p className="text-3xl font-bold text-red-500">{stats.equiposBaja}</p>
          </div>
        </div>

      </div>

      {/* Tabla préstamos recientes — datos reales */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Préstamos Recientes</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-gray-400 uppercase border-b border-gray-100">
                <th className="pb-3 font-medium">Usuario</th>
                <th className="pb-3 font-medium">Equipo</th>
                <th className="pb-3 font-medium">Fecha Préstamo</th>
                <th className="pb-3 font-medium">Devolución Programada</th>
                <th className="pb-3 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-10 text-center text-gray-400 text-sm animate-pulse">
                    Cargando préstamos...
                  </td>
                </tr>
              ) : prestamos.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-10 text-center text-gray-400 text-sm">
                    No hay préstamos registrados aún.
                  </td>
                </tr>
              ) : (
                prestamos.map(p => (
                  <tr key={p.id} className="text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <td className="py-3 font-medium">{p.usuarioNombre}</td>
                    <td className="py-3 text-gray-500">{p.equipoNombre}</td>
                    <td className="py-3 text-gray-500">{formatFecha(p.fechaPrestamo)}</td>
                    <td className="py-3 text-gray-500">{formatFecha(p.fechaDevolucionProgramada)}</td>
                    <td className="py-3">{renderEstado(p.devuelto)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}