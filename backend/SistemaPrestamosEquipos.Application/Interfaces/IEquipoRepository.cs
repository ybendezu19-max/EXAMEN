using SistemaPrestamosEquipos.Domain.Entities;

namespace SistemaPrestamosEquipos.Application.Interfaces;

public interface IEquipoRepository
{
    Task<List<Equipo>> ObtenerTodosAsync();

    Task<Equipo?> ObtenerPorIdAsync(Guid id);

    Task CrearAsync(Equipo equipo);

    Task ActualizarAsync(Equipo equipo);

    Task EliminarAsync(Equipo equipo);
}