namespace SistemaPrestamosEquipos.Domain.Entities;

public class Usuario
{
    public Guid Id { get; set; }

    public string Nombres { get; set; } = "";

    public string Apellidos { get; set; } = "";

    public string Correo { get; set; } = "";

    public string Area { get; set; } = "";

    public bool Activo { get; set; } = true;

    public ICollection<Prestamo> Prestamos { get; set; }
        = new List<Prestamo>();
}