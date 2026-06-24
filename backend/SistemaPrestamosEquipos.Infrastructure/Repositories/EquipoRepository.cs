using Microsoft.EntityFrameworkCore;
using SistemaPrestamosEquipos.Application.Interfaces;
using SistemaPrestamosEquipos.Domain.Entities;
using SistemaPrestamosEquipos.Infrastructure.Persistence;

namespace SistemaPrestamosEquipos.Infrastructure.Repositories;

public class EquipoRepository : IEquipoRepository
{
    private readonly AppDbContext _context;

    public EquipoRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Equipo>> ObtenerTodosAsync()
    {
        return await _context.Equipos.ToListAsync();
    }

    public async Task<Equipo?> ObtenerPorIdAsync(Guid id)
    {
        return await _context.Equipos.FindAsync(id);
    }

    public async Task CrearAsync(Equipo equipo)
    {
        _context.Equipos.Add(equipo);
        await _context.SaveChangesAsync();
    }

    public async Task ActualizarAsync(Equipo equipo)
    {
        _context.Equipos.Update(equipo);
        await _context.SaveChangesAsync();
    }

    public async Task EliminarAsync(Equipo equipo)
    {
        _context.Equipos.Remove(equipo);
        await _context.SaveChangesAsync();
    }
}