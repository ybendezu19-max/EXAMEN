// src/pages/UsuariosPage.jsx
import { useEffect, useState } from 'react';
import api from '../services/api';
// Agregado el import del nuevo modal
import ModalRegistrarUsuario from '../components/ModalRegistrarUsuario';

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  // Agregado el estado para controlar el modal
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    api.get('/Usuarios')
      .then(res => setUsuarios(res.data))
      .catch(err => console.error("Error al obtener usuarios:", err));
  }, []);

  const totalUsuarios = usuarios.length;
  const activos = usuarios.filter(u => u.activo).length;
  const inactivos = totalUsuarios - activos;
  const areas = new Set(usuarios.map(u => u.area)).size;

  const renderEstado = (activo) => {
    const esActivo = activo;
    return esActivo ? (
      <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-full text-xs font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
        Activo
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-full text-xs font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
        Inactivo
      </span>
    );
  };

  // Genera iniciales para el avatar
  const getiniciales = (nombre, apellido) => {
    return `${nombre?.[0] || ''}${apellido?.[0] || ''}`.toUpperCase();
  };

  // Color de avatar según área (opcional, da vida visual)
  const coloresAvatar = [
    'bg-indigo-500', 'bg-purple-500', 'bg-blue-500',
    'bg-pink-500', 'bg-teal-500', 'bg-orange-500'
  ];
  const getColorAvatar = (id) => coloresAvatar[id % coloresAvatar.length];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* Renderizado del ModalRegistrarUsuario */}
      <ModalRegistrarUsuario
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={() => window.location.reload()}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Gestión de Usuarios</h2>
          <p className="text-gray-500 mt-1">Administra colaboradores y sus áreas</p>
        </div>
        {/* Agregado onClick={() => setOpenModal(true)} al botón */}
        <button 
          onClick={() => setOpenModal(true)}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Registrar Usuario
        </button>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-indigo-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Usuarios</p>
            <p className="text-3xl font-bold text-gray-800">{totalUsuarios}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-green-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Activos</p>
            <p className="text-3xl font-bold text-green-600">{activos}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-red-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Inactivos</p>
            <p className="text-3xl font-bold text-red-500">{inactivos}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-purple-100 p-3 rounded-xl">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500">Áreas</p>
            <p className="text-3xl font-bold text-purple-600">{areas}</p>
          </div>
        </div>

      </div>

      {/* Tabla */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Lista de Colaboradores</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-gray-400 uppercase bg-gray-50 border-b border-gray-100">
                <th className="py-3 px-6 font-medium">Colaborador</th>
                <th className="py-3 px-6 font-medium">Correo Institucional</th>
                <th className="py-3 px-6 font-medium">Área</th>
                <th className="py-3 px-6 font-medium">Estado</th>
                <th className="py-3 px-6 font-medium text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-16 text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p className="text-sm">Sin usuarios registrados</p>
                    </div>
                  </td>
                </tr>
              ) : (
                usuarios.map(user => (
                  <tr key={user.id} className="text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold ${getColorAvatar(user.id)}`}>
                          {getiniciales(user.nombres, user.apellidos)}
                        </div>
                        <span className="font-semibold text-gray-800">
                          {user.nombres} {user.apellidos}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-500">{user.correo}</td>
                    <td className="py-4 px-6">
                      <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-lg">
                        {user.area}
                      </span>
                    </td>
                    <td className="py-4 px-6">{renderEstado(user.activo)}</td>
                    <td className="py-4 px-6 text-center">
                      <button className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-xs font-medium mr-4 transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Editar
                      </button>
                      <button className="inline-flex items-center gap-1 text-red-500 hover:text-red-700 text-xs font-medium transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                        </svg>
                        Deshabilitar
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