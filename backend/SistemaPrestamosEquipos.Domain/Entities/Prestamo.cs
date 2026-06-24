namespace SistemaPrestamosEquipos.Domain.Entities;

public class Prestamo
{
    public Guid Id { get; set; }

    public Guid UsuarioId { get; set; }

    public Usuario Usuario { get; set; }

    public Guid EquipoId { get; set; }

    public Equipo Equipo { get; set; }

    public DateTime FechaPrestamo { get; set; }

    public DateTime FechaDevolucionProgramada { get; set; }

    public DateTime? FechaDevolucionReal { get; set; }

    public bool Devuelto { get; set; }

    public string Observaciones { get; set; } = "";
}