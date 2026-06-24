using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SistemaPrestamosEquipos.Application.DTOs;
using SistemaPrestamosEquipos.Domain.Enums;
using SistemaPrestamosEquipos.Infrastructure.Persistence;

namespace SistemaPrestamosEquipos.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly AppDbContext _context;

    public DashboardController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<DashboardDTO>> ObtenerDashboard()
    {
        // Total de equipos
        var totalEquipos = await _context.Equipos.CountAsync();

        // Equipos por estado
        var disponibles = await _context.Equipos
            .CountAsync(e => e.Estado == EstadoEquipo.Disponible);

        var prestados = await _context.Equipos
            .CountAsync(e => e.Estado == EstadoEquipo.Prestado);

        var mantenimiento = await _context.Equipos
            .CountAsync(e => e.Estado == EstadoEquipo.Mantenimiento);

        var baja = await _context.Equipos
            .CountAsync(e => e.Estado == EstadoEquipo.Baja);

        // Histórico de préstamos
        var totalPrestamos = await _context.Prestamos.CountAsync();

        // Área que más solicita equipos
        var areaMasSolicitante = await _context.Prestamos
            .Include(p => p.Usuario)
            .GroupBy(p => p.Usuario!.Area)
            .OrderByDescending(g => g.Count())
            .Select(g => g.Key)
            .FirstOrDefaultAsync() ?? "Sin datos";

        var dashboard = new DashboardDTO
        {
            TotalEquipos = totalEquipos,

            EquiposDisponibles = disponibles,

            EquiposPrestados = prestados,

            EquiposMantenimiento = mantenimiento,

            EquiposBaja = baja,

            TotalPrestamos = totalPrestamos,

            AreaMasSolicitante = areaMasSolicitante
        };

        return Ok(dashboard);
    }
}