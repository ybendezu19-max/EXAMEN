using SistemaPrestamosEquipos.Application.DTOs;
using SistemaPrestamosEquipos.Application.Interfaces;
using SistemaPrestamosEquipos.Domain.Enums;

namespace SistemaPrestamosEquipos.Application.Services;

public class DashboardService
{
    private readonly IEquipoRepository _equipoRepository;
    private readonly IPrestamoRepository _prestamoRepository;

    public DashboardService(
        IEquipoRepository equipoRepository,
        IPrestamoRepository prestamoRepository)
    {
        _equipoRepository = equipoRepository;
        _prestamoRepository = prestamoRepository;
    }

    public async Task<DashboardDTO> ObtenerDashboardAsync()
    {
        var equipos =
            await _equipoRepository.ObtenerTodosAsync();

        var prestamos =
            await _prestamoRepository.ObtenerTodosAsync();

        var dashboard = new DashboardDTO
        {
            TotalEquipos = equipos.Count,

            EquiposDisponibles =
                equipos.Count(x =>
                    x.Estado == EstadoEquipo.Disponible),

            EquiposPrestados =
                equipos.Count(x =>
                    x.Estado == EstadoEquipo.Prestado),

            EquiposMantenimiento =
                equipos.Count(x =>
                    x.Estado == EstadoEquipo.Mantenimiento),

            EquiposBaja =
                equipos.Count(x =>
                    x.Estado == EstadoEquipo.Baja),

            TotalPrestamos =
                prestamos.Count
        };

        return dashboard;
    }
}