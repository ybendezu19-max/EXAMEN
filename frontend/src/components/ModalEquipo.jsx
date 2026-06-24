import { useState } from 'react';
import api from '../services/api';

export default function ModalEquipo({
  isOpen,
  onClose,
  onSuccess
}) {
  const [tipo, setTipo] = useState('');
  const [marca, setMarca] = useState('');
  const [nombre, setNombre] = useState('');
  const [codigoPatrimonial, setCodigoPatrimonial] =
    useState('');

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

      setTipo('');
      setMarca('');
      setNombre('');
      setCodigoPatrimonial('');

    } catch (error) {

      alert(
        error.response?.data ||
        'Error al registrar equipo'
      );

    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl p-6 w-full max-w-md">

        <h2 className="text-xl font-bold mb-4">
          Registrar Equipo
        </h2>

        <form
          onSubmit={guardar}
          className="space-y-4"
        >

          <input
            type="text"
            placeholder="Tipo"
            value={tipo}
            onChange={(e) =>
              setTipo(e.target.value)
            }
            className="w-full border p-2 rounded-lg"
            required
          />

          <input
            type="text"
            placeholder="Marca"
            value={marca}
            onChange={(e) =>
              setMarca(e.target.value)
            }
            className="w-full border p-2 rounded-lg"
            required
          />

          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
            className="w-full border p-2 rounded-lg"
            required
          />

          <input
            type="text"
            placeholder="Código Patrimonial"
            value={codigoPatrimonial}
            onChange={(e) =>
              setCodigoPatrimonial(e.target.value)
            }
            className="w-full border p-2 rounded-lg"
            required
          />

          <div className="flex justify-end gap-2">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
            >
              Guardar
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}