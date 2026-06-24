using SistemaPrestamosEquipos.Application.Interfaces;
using SistemaPrestamosEquipos.Domain.Entities;
using SistemaPrestamosEquipos.Domain.Enums;

namespace SistemaPrestamosEquipos.Application.Services;

public class PrestamoService
{
    private readonly IPrestamoRepository _prestamoRepo;
    private readonly IEquipoRepository _equipoRepo;

    public PrestamoService(
        IPrestamoRepository prestamoRepo,
        IEquipoRepository equipoRepo)
    {
        _prestamoRepo = prestamoRepo;
        _equipoRepo = equipoRepo;
    }

    public async Task RegistrarPrestamoAsync(Prestamo prestamo)
    {
        var equipo =
            await _equipoRepo.ObtenerPorIdAsync(prestamo.EquipoId);

        if (equipo == null)
            throw new Exception("Equipo no encontrado");

        if (equipo.Estado != EstadoEquipo.Disponible)
            throw new Exception(
                "El equipo no puede prestarse");

        if (prestamo.FechaDevolucionProgramada
            <= prestamo.FechaPrestamo)
        {
            throw new Exception(
                "Fecha devolución inválida");
        }

        equipo.Estado = EstadoEquipo.Prestado;

        await _equipoRepo.ActualizarAsync(equipo);

        await _prestamoRepo.CrearAsync(prestamo);
    }

    public async Task RegistrarDevolucionAsync(
        Guid prestamoId,
        string observacion)
    {
        if (string.IsNullOrWhiteSpace(observacion))
            throw new Exception(
                "Debe ingresar observación");

        var prestamo =
            await _prestamoRepo.ObtenerPorIdAsync(prestamoId);

        if (prestamo == null)
            throw new Exception("No existe");

        prestamo.Devuelto = true;

        prestamo.Observaciones = observacion;

        prestamo.FechaDevolucionReal = DateTime.UtcNow;

        await _prestamoRepo.ActualizarAsync(prestamo);

        var equipo =
            await _equipoRepo.ObtenerPorIdAsync(
                prestamo.EquipoId);

        equipo.Estado = EstadoEquipo.Disponible;

        await _equipoRepo.ActualizarAsync(equipo);
    }
}