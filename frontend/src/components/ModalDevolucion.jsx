import { useState } from 'react';
import api from '../services/api';

export default function ModalDevolucion({
  prestamoId,
  isOpen,
  onClose,
  onSuccess
}) {
  const [observaciones, setObservaciones] = useState('');

  if (!isOpen) return null;

  const guardar = async (e) => {
    e.preventDefault();

    if (!observaciones.trim()) {
      alert('Debe ingresar observaciones');
      return;
    }

    try {
      await api.put(
        `/Prestamos/devolver/${prestamoId}`,
        {
          observaciones
        }
      );

      onSuccess();
      onClose();
    } catch (error) {
      alert(error.response?.data || 'Error');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">

        <h2 className="text-xl font-bold mb-4">
          Registrar Devolución
        </h2>

        <form onSubmit={guardar}>

          <textarea
            rows="4"
            className="w-full border rounded p-3"
            placeholder="Observaciones"
            value={observaciones}
            onChange={(e) =>
              setObservaciones(e.target.value)
            }
          />

          <div className="flex justify-end gap-2 mt-4">

            <button
              type="button"
              onClick={onClose}
              className="border px-4 py-2 rounded"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Registrar
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}