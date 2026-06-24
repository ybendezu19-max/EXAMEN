namespace SistemaPrestamosEquipos.Application.DTOs;

public class PrestamoDTO
{
    public Guid Id { get; set; }

    public Guid UsuarioId { get; set; }

    public Guid EquipoId { get; set; }

    public DateTime FechaPrestamo { get; set; }

    public DateTime FechaDevolucionProgramada { get; set; }

    public DateTime? FechaDevolucionReal { get; set; }

    public bool Devuelto { get; set; }

    public string Observaciones { get; set; } = string.Empty;

    public string UsuarioNombre { get; set; } = string.Empty;

    public string EquipoNombre { get; set; } = string.Empty;
}