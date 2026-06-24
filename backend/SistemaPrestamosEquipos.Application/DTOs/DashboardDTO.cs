namespace SistemaPrestamosEquipos.Application.DTOs;

public class DashboardDTO
{
    public int TotalEquipos { get; set; }

    public int EquiposDisponibles { get; set; }

    public int EquiposPrestados { get; set; }

    public int EquiposMantenimiento { get; set; }

    public int EquiposBaja { get; set; }

    public int TotalPrestamos { get; set; }

    public string AreaMasSolicitante { get; set; } = "";
}