namespace SistemaPrestamosEquipos.Application.DTOs;

public class EquipoDTO
{
    public Guid Id { get; set; }

    public string Tipo { get; set; } = string.Empty;

    public string Marca { get; set; } = string.Empty;

    public string Nombre { get; set; } = string.Empty;

    public string CodigoPatrimonial { get; set; } = string.Empty;

    public string Estado { get; set; } = string.Empty;
}