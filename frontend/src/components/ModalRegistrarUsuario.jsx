import { useState } from 'react';
import api from '../services/api';

export default function ModalRegistrarUsuario({
  isOpen,
  onClose,
  onSuccess
}) {
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [correo, setCorreo] = useState('');
  const [area, setArea] = useState('');

  if (!isOpen) return null;

  const guardar = async (e) => {
    e.preventDefault();

    try {
      await api.post('/Usuarios', {
        nombres,
        apellidos,
        correo,
        area
      });

      onSuccess();
      onClose();
    } catch (error) {
      alert(error.response?.data || 'Error al registrar');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">

        <h2 className="text-xl font-bold mb-4">
          Registrar Usuario
        </h2>

        <form onSubmit={guardar} className="space-y-4">

          <input
            className="w-full border p-2 rounded"
            placeholder="Nombres"
            value={nombres}
            onChange={(e) => setNombres(e.target.value)}
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Apellidos"
            value={apellidos}
            onChange={(e) => setApellidos(e.target.value)}
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Área"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />

          <div className="flex justify-end gap-2">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              Guardar
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}