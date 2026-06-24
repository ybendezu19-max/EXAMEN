using Microsoft.AspNetCore.Mvc;
using SistemaPrestamosEquipos.Application.DTOs;
using SistemaPrestamosEquipos.Application.Interfaces;
using SistemaPrestamosEquipos.Application.Services;
using SistemaPrestamosEquipos.Domain.Entities;

namespace SistemaPrestamosEquipos.API.Controller;

[ApiController]
[Route("api/[controller]")]
public class PrestamosController : ControllerBase
{
    private readonly IPrestamoRepository _prestamoRepository;
    private readonly PrestamoService _prestamoService;

    public PrestamosController(
        IPrestamoRepository prestamoRepository,
        PrestamoService prestamoService)
    {
        _prestamoRepository = prestamoRepository;
        _prestamoService = prestamoService;
    }

    [HttpGet]
    public async Task<IActionResult> ObtenerTodos()
    {
        var prestamos = await _prestamoRepository.ObtenerTodosAsync();

        var resultado = prestamos.Select(x => new PrestamoDTO
        {
            Id = x.Id,
            UsuarioId = x.UsuarioId,
            EquipoId = x.EquipoId,
            FechaPrestamo = x.FechaPrestamo,
            FechaDevolucionProgramada = x.FechaDevolucionProgramada,
            FechaDevolucionReal = x.FechaDevolucionReal,
            Devuelto = x.Devuelto,
            Observaciones = x.Observaciones,
            UsuarioNombre = $"{x.Usuario.Nombres} {x.Usuario.Apellidos}",
            EquipoNombre = x.Equipo.Nombre
        });

        return Ok(resultado);
    }

    [HttpPost]
public async Task<IActionResult> Crear(PrestamoDTO dto)
{
    try
    {
        var prestamo = new Prestamo
        {
            UsuarioId = dto.UsuarioId,
            EquipoId = dto.EquipoId,
            // ← Convertir a UTC explícitamente
            FechaPrestamo = DateTime.SpecifyKind(dto.FechaPrestamo, DateTimeKind.Utc),
            FechaDevolucionProgramada = DateTime.SpecifyKind(dto.FechaDevolucionProgramada, DateTimeKind.Utc)
        };

        await _prestamoService.RegistrarPrestamoAsync(prestamo);

        return Ok(new { mensaje = "Préstamo registrado" });
    }
    catch (Exception ex)
    {
        return BadRequest(ex.Message);
    }
}
    [HttpPut("devolver/{id}")]
    public async Task<IActionResult> Devolver(
        Guid id,
        DevolucionDTO dto)
    {
        try
        {
            await _prestamoService
                .RegistrarDevolucionAsync(
                    id,
                    dto.Observaciones);

            return Ok("Devolución registrada");
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}