using Microsoft.AspNetCore.Mvc;
using SistemaPrestamosEquipos.Application.DTOs;
using SistemaPrestamosEquipos.Application.Interfaces;
using SistemaPrestamosEquipos.Domain.Entities;

namespace SistemaPrestamosEquipos.API.Controller;

[ApiController]
[Route("api/[controller]")]
public class UsuariosController : ControllerBase
{
    private readonly IUsuarioRepository _usuarioRepository;

    public UsuariosController(
        IUsuarioRepository usuarioRepository)
    {
        _usuarioRepository = usuarioRepository;
    }

    [HttpGet]
    public async Task<IActionResult> ObtenerTodos()
    {
        var usuarios =
            await _usuarioRepository.ObtenerTodosAsync();

        return Ok(usuarios);
    }

    [HttpPost]
    public async Task<IActionResult> Crear(
        UsuarioDTO dto)
    {
        var usuario = new Usuario
        {
            Nombres = dto.Nombres,
            Apellidos = dto.Apellidos,
            Correo = dto.Correo,
            Area = dto.Area,
            Activo = true
        };

        await _usuarioRepository.CrearAsync(usuario);

        return Ok(usuario);
    }

    [HttpPut("deshabilitar/{id}")]
    public async Task<IActionResult> Deshabilitar(
        Guid id)
    {
        var usuario =
            await _usuarioRepository.ObtenerPorIdAsync(id);

        if (usuario == null)
            return NotFound();

        usuario.Activo = false;

        await _usuarioRepository
            .ActualizarAsync(usuario);

        return Ok();
    }
}