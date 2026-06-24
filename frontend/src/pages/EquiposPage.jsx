import { useEffect, useState } from 'react';
import api from '../services/api';
import ModalRegistrarEquipo from '../components/ModalRegistrarEquipo';
// 2. Importar el modal en EquiposPage (Ya estaba presente, se mantiene)
import ModalEquipo from '../components/ModalEquipo';

export default function EquiposPage() {
  const [equipos, setEquipos] = useState([]);
  
  // 3. Crear estados para controlar el modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 4. Función de recarga y reemplazo de useEffect
  const cargarEquipos = () => {
    api.get('/Equipos')
      .then(res => setEquipos(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    cargarEquipos();
  }, []);

  const totalEquipos = equipos.length;
  const disponibles = equipos.filter(e => e.estado === 'Disponible').length;
  const prestados = equipos.filter(e => e.estado === 'Prestado').length;
  const mantenimiento = equipos.filter(e => e.estado === 'Mantenimiento').length;

  const renderEstado = (estado) => {
    const estilos = {
      'Disponible': 'bg-green-50 text-green-700 border border-green-200',
      'Prestado': 'bg-blue-50 text-blue-700 border border-blue-200',
      'Mantenimiento': 'bg-orange-50 text-orange-700 border border-orange-200',
      'Baja': 'bg-red-50 text-red-700 border border-red-200',
    };
    const puntos = {
      'Disponible': 'bg-green-500',
      'Prestado': 'bg-blue-500',
      'Mantenimiento': 'bg-orange-500',
      'Baja': 'bg-red-500',
    };
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${estilos[estado] || 'bg-gray-100 text-gray-600'}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${puntos[estado] || 'bg-gray-400'}`}></span>
        {estado}
      </span>
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      
      {/* 5. Renderizar el modal justo dentro del return, antes del primer <div> */}
      <ModalEquipo
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={cargarEquipos}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Inventario de Equipos</h2>
          <p className="text-gray-500 mt-1">Control de activos tecnológicos</p>
        </div>
        {/* 6. Conectar el botón con la acción onClick para abrir el modal */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Registrar Equipo
        </button>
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
            <p className="text-3xl font-bold text-gray-800">{totalEquipos}</p>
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
            <p className="text-3xl font-bold text-green-600">{disponibles}</p>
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
            <p className="text-3xl font-bold text-blue-600">{prestados}</p>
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
            <p className="text-3xl font-bold text-orange-500">{mantenimiento}</p>
          </div>
        </div>

      </div>

      {/* Tabla */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Lista de Equipos</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-gray-400 uppercase bg-gray-50 border-b border-gray-100">
                <th className="py-3 px-6 font-medium">Cód. Patrimonial</th>
                <th className="py-3 px-6 font-medium">Nombre / Modelo</th>
                <th className="py-3 px-6 font-medium">Tipo</th>
                <th className="py-3 px-6 font-medium">Marca</th>
                <th className="py-3 px-6 font-medium">Estado</th>
                <th className="py-3 px-6 font-medium text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {equipos.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-16 text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                      <p className="text-sm">Sin equipos registrados</p>
                    </div>
                  </td>
                </tr>
              ) : (
                equipos.map(eq => (
                  <tr key={eq.id} className="text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 font-mono text-xs text-gray-500">{eq.codigoPatrimonial}</td>
                    <td className="py-4 px-6 font-semibold text-gray-800">{eq.nombre}</td>
                    <td className="py-4 px-6 text-gray-500">{eq.tipo}</td>
                    <td className="py-4 px-6 text-gray-500">{eq.marca}</td>
                    <td className="py-4 px-6">{renderEstado(eq.estado)}</td>
                    <td className="py-4 px-6 text-center">
                      <button className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-xs font-medium mr-4 transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Editar
                      </button>
                      <button className="inline-flex items-center gap-1 text-red-500 hover:text-red-700 text-xs font-medium transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1H5" />
                        </svg>
                        Eliminar
                      </button>
                    </td>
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