namespace SistemaPrestamosEquipos.Application.DTOs;

public class UsuarioDTO
{
    public Guid Id { get; set; }

    public string Nombres { get; set; } = string.Empty;

    public string Apellidos { get; set; } = string.Empty;

    public string Correo { get; set; } = string.Empty;

    public string Area { get; set; } = string.Empty;

    public bool Activo { get; set; }
}