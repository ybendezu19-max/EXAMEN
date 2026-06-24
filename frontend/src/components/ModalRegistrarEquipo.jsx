import { useState } from 'react';
import api from '../services/api';

export default function ModalRegistrarEquipo({
  isOpen,
  onClose,
  onSuccess
}) {
  const [tipo, setTipo] = useState('');
  const [marca, setMarca] = useState('');
  const [nombre, setNombre] = useState('');
  const [codigoPatrimonial, setCodigoPatrimonial] = useState('');

  if (!isOpen) return null;

  const guardar = async (e) => {
    e.preventDefault();

    try {
      await api.post('/Equipos', {
        tipo,
        marca,
        nombre,
        codigoPatrimonial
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
          Registrar Equipo
        </h2>

        <form onSubmit={guardar} className="space-y-4">

          <input
            className="w-full border p-2 rounded"
            placeholder="Tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Marca"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Código Patrimonial"
            value={codigoPatrimonial}
            onChange={(e) => setCodigoPatrimonial(e.target.value)}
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