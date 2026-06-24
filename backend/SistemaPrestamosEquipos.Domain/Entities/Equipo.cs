using SistemaPrestamosEquipos.Domain.Enums;

namespace SistemaPrestamosEquipos.Domain.Entities;

public class Equipo
{
    public Guid Id { get; set; }

    public string Tipo { get; set; } = string.Empty;

    public string Marca { get; set; } = string.Empty;

    public string Nombre { get; set; } = string.Empty;

    public string CodigoPatrimonial { get; set; } = string.Empty;

    public EstadoEquipo Estado { get; set; }
        = EstadoEquipo.Disponible;

    public ICollection<Prestamo> Prestamos { get; set; }
        = new List<Prestamo>();
}