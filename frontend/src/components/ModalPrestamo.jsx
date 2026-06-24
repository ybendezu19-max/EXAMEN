import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ModalPrestamo({
  isOpen,
  onClose,
  onSuccess
}) {
  const [usuarios, setUsuarios] = useState([]);
  const [equipos, setEquipos] = useState([]);

  const [usuarioId, setUsuarioId] = useState('');
  const [equipoId, setEquipoId] = useState('');
  const [fechaPrestamo, setFechaPrestamo] = useState('');
  const [fechaDevolucionProgramada, setFechaDevolucionProgramada] =
    useState('');

  useEffect(() => {
    if (!isOpen) return;

    api.get('/Usuarios')
      .then(res => setUsuarios(
        res.data.filter(x => x.activo)
      ));

    api.get('/Equipos')
      .then(res => setEquipos(
        res.data.filter(
          x => x.estado === 'Disponible'
        )
      ));

  }, [isOpen]);

  if (!isOpen) return null;

  const guardar = async (e) => {
    e.preventDefault();

    try {

      await api.post('/Prestamos', {
        usuarioId,
        equipoId,
        fechaPrestamo,
        fechaDevolucionProgramada
      });

      onSuccess();
      onClose();

    } catch (error) {

      alert(
        error.response?.data ||
        'Error al registrar préstamo'
      );

    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl p-6 w-full max-w-lg">

        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Registrar Préstamo
        </h2>

        <form
          onSubmit={guardar}
          className="space-y-4"
        >

          <div>
            <label className="block text-sm font-medium mb-1">
              Usuario
            </label>

            <select
              value={usuarioId}
              onChange={(e) =>
                setUsuarioId(e.target.value)
              }
              className="w-full border rounded-lg p-2"
              required
            >
              <option value="">
                Seleccione usuario
              </option>

              {usuarios.map(u => (
                <option
                  key={u.id}
                  value={u.id}
                >
                  {u.nombres} {u.apellidos}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Equipo
            </label>

            <select
              value={equipoId}
              onChange={(e) =>
                setEquipoId(e.target.value)
              }
              className="w-full border rounded-lg p-2"
              required
            >
              <option value="">
                Seleccione equipo
              </option>

              {equipos.map(eq => (
                <option
                  key={eq.id}
                  value={eq.id}
                >
                  {eq.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Fecha Préstamo
            </label>

            <input
              type="date"
              value={fechaPrestamo}
              onChange={(e) =>
                setFechaPrestamo(e.target.value)
              }
              className="w-full border rounded-lg p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Fecha Devolución
            </label>

            <input
              type="date"
              value={fechaDevolucionProgramada}
              onChange={(e) =>
                setFechaDevolucionProgramada(
                  e.target.value
                )
              }
              className="w-full border rounded-lg p-2"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">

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
              Registrar
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}