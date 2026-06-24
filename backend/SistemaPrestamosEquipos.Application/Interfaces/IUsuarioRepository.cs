using SistemaPrestamosEquipos.Domain.Entities;

namespace SistemaPrestamosEquipos.Application.Interfaces;

public interface IUsuarioRepository
{
    Task<List<Usuario>> ObtenerTodosAsync();

    Task<Usuario?> ObtenerPorIdAsync(Guid id);

    Task CrearAsync(Usuario usuario);

    Task ActualizarAsync(Usuario usuario);
}