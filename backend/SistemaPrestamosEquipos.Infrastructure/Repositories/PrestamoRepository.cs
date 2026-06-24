using Microsoft.EntityFrameworkCore;
using SistemaPrestamosEquipos.Application.Interfaces;
using SistemaPrestamosEquipos.Domain.Entities;
using SistemaPrestamosEquipos.Infrastructure.Persistence;

namespace SistemaPrestamosEquipos.Infrastructure.Repositories;

public class PrestamoRepository : IPrestamoRepository
{
    private readonly AppDbContext _context;

    public PrestamoRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Prestamo>> ObtenerTodosAsync()
    {
        return await _context.Prestamos
            .Include(x => x.Usuario)
            .Include(x => x.Equipo)
            .ToListAsync();
    }

    public async Task<Prestamo?> ObtenerPorIdAsync(Guid id)
    {
        return await _context.Prestamos
            .Include(x => x.Usuario)
            .Include(x => x.Equipo)
            .FirstOrDefaultAsync(x => x.Id == id);
    }

    public async Task CrearAsync(Prestamo prestamo)
    {
        _context.Prestamos.Add(prestamo);
        await _context.SaveChangesAsync();
    }

    public async Task ActualizarAsync(Prestamo prestamo)
    {
        _context.Prestamos.Update(prestamo);
        await _context.SaveChangesAsync();
    }
}