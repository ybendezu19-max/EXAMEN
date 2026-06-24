using SistemaPrestamosEquipos.Domain.Entities;

namespace SistemaPrestamosEquipos.Application.Interfaces;

public interface IPrestamoRepository
{
    Task<List<Prestamo>> ObtenerTodosAsync();

    Task<Prestamo?> ObtenerPorIdAsync(Guid id);

    Task CrearAsync(Prestamo prestamo);

    Task ActualizarAsync(Prestamo prestamo);
}