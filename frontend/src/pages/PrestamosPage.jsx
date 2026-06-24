// src/pages/PrestamosPage.jsx
import { useEffect, useState } from 'react';
import api from '../services/api';
import ModalPrestamo from '../components/ModalPrestamo';
import ModalDevolucion from '../components/ModalDevolucion';

export default function PrestamosPage() {
  const [prestamos, setPrestamos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDevolucionModalOpen, setIsDevolucionModalOpen] = useState(false);
  const [prestamoId, setPrestamoId] = useState(null);

  const fetchPrestamos = () => {
    api.get('/Prestamos')
      .then(res => setPrestamos(res.data))
      .catch(err => console.error("Error al obtener préstamos:", err));
  };

  useEffect(() => {
    fetchPrestamos();
  }, []);

  const totalPrestamos = prestamos.length;
  const prestamosActivos = prestamos.filter(p => !p.devuelto).length;
  const devueltos = prestamos.filter(p => p.devuelto).length;
  const tasaRetorno = totalPrestamos > 0 ? ((devueltos / totalPrestamos) * 100).toFixed(1) : 0;

  const obtenerEstado = (prestamo) => {
    return prestamo.devuelto ? 'Devuelto' : 'En Préstamo';
  };

  const renderEstado = (estado) => {
    const colores = {
      'En Préstamo': 'bg-blue-100 text-blue-700',
      'Pendiente': 'bg-blue-100 text-blue-700',
      'Vencimiento Próximo': 'bg-yellow-100 text-yellow-700',
      'Vencido': 'bg-red-100 text-red-700',
      'Devuelto': 'bg-green-100 text-green-700'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${colores[estado] || 'bg-gray-100 text-gray-700'}`}>
        {estado}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  // Abre el modal de devolución con el id del préstamo
  const handleAbrirDevolucion = (id) => {
    setPrestamoId(id);
    setIsDevolucionModalOpen(true);
  };

  return (
    <div className="p-8">
      {/* Modal Registrar Préstamo */}
      <ModalPrestamo
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchPrestamos}
      />

      {/* Modal Registrar Devolución */}
      <ModalDevolucion
        isOpen={isDevolucionModalOpen}
        onClose={() => setIsDevolucionModalOpen(false)}
        prestamoId={prestamoId}
        onSuccess={fetchPrestamos}
      />

      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Préstamos y Devoluciones</h2>
          <p className="text-gray-500 text-sm">Gestiona el historial y los movimientos de equipos.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <span>+</span> Registrar Préstamo
        </button>
      </div>

      {/* Tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Total en Préstamo</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{prestamosActivos}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Vencimientos Hoy</p>
          <p className="text-3xl font-bold text-orange-600 mt-2">
            {prestamos.filter(p => !p.devuelto && p.estado === 'Vencido').length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Tasa de Retorno</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{tasaRetorno}%</p>
        </div>
      </div>

      {/* Tabla de Préstamos */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
        <h3 className="font-semibold text-gray-700 mb-4">Historial de Movimientos</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-gray-500 text-sm">
              <th className="py-3 px-4">Usuario</th>
              <th className="py-3 px-4">Equipo</th>
              <th className="py-3 px-4">F. Préstamo</th>
              <th className="py-3 px-4">F. Devolución</th>
              <th className="py-3 px-4">Estado</th>
              <th className="py-3 px-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {prestamos.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-8 text-gray-400">
                  Cargando préstamos o sin movimientos...
                </td>
              </tr>
            ) : (
              prestamos.map(p => (
                <tr key={p.id} className="border-b text-gray-700 text-sm hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{p.usuarioNombre || p.usuario?.nombre || 'N/A'}</td>
                  <td className="py-3 px-4">{p.equipoNombre || p.equipo?.nombre || 'N/A'}</td>
                  <td className="py-3 px-4 text-gray-600">{formatDate(p.fechaPrestamo)}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {formatDate(p.fechaDevolucionReal ?? p.fechaDevolucionProgramada)}
                  </td>
                  <td className="py-3 px-4">{renderEstado(obtenerEstado(p))}</td>
                  <td className="py-3 px-4 text-center">
                    {!p.devuelto ? (
                      <button
                        onClick={() => handleAbrirDevolucion(p.id)}
                        className="bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-lg hover:bg-green-100 text-xs font-medium"
                      >
                        Registrar Devolución
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs">Completado</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}