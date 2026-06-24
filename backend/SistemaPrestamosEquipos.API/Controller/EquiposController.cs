using Microsoft.AspNetCore.Mvc;
using SistemaPrestamosEquipos.Application.DTOs;
using SistemaPrestamosEquipos.Application.Interfaces;
using SistemaPrestamosEquipos.Domain.Entities;
using SistemaPrestamosEquipos.Domain.Enums;

namespace SistemaPrestamosEquipos.API.Controller;

[ApiController]
[Route("api/[controller]")]
public class EquiposController : ControllerBase
{
    private readonly IEquipoRepository _equipoRepository;

    public EquiposController(
        IEquipoRepository equipoRepository)
    {
        _equipoRepository = equipoRepository;
    }

    [HttpGet]
    public async Task<IActionResult> ObtenerTodos()
    {
        var equipos =
            await _equipoRepository.ObtenerTodosAsync();

        return Ok(equipos);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Obtener(Guid id)
    {
        var equipo =
            await _equipoRepository.ObtenerPorIdAsync(id);

        if (equipo == null)
            return NotFound();

        return Ok(equipo);
    }

    [HttpPost]
    public async Task<IActionResult> Crear(
        EquipoDTO dto)
    {
        var equipo = new Equipo
        {
            Tipo = dto.Tipo,
            Marca = dto.Marca,
            Nombre = dto.Nombre,
            CodigoPatrimonial = dto.CodigoPatrimonial,
            Estado = EstadoEquipo.Disponible
        };

        await _equipoRepository.CrearAsync(equipo);

        return Ok(equipo);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Editar(
        Guid id,
        EquipoDTO dto)
    {
        var equipo =
            await _equipoRepository.ObtenerPorIdAsync(id);

        if (equipo == null)
            return NotFound();

        equipo.Tipo = dto.Tipo;
        equipo.Marca = dto.Marca;
        equipo.Nombre = dto.Nombre;
        equipo.CodigoPatrimonial = dto.CodigoPatrimonial;

        await _equipoRepository.ActualizarAsync(equipo);

        return Ok(equipo);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(Guid id)
    {
        var equipo =
            await _equipoRepository.ObtenerPorIdAsync(id);

        if (equipo == null)
            return NotFound();

        if (equipo.Prestamos.Any())
        {
            return BadRequest(
                "No se puede eliminar porque tiene historial de préstamos");
        }

        await _equipoRepository.EliminarAsync(equipo);

        return Ok();
    }
}