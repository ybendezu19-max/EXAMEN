using Microsoft.EntityFrameworkCore;
using SistemaPrestamosEquipos.Domain.Entities;

namespace SistemaPrestamosEquipos.Infrastructure.Persistence;

public class AppDbContext : DbContext
{
    public AppDbContext(
        DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<Usuario> Usuarios => Set<Usuario>();

    public DbSet<Equipo> Equipos => Set<Equipo>();

    public DbSet<Prestamo> Prestamos => Set<Prestamo>();

    protected override void OnModelCreating(
        ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<Usuario>()
            .HasIndex(x => x.Correo)
            .IsUnique();

        builder.Entity<Equipo>()
            .HasIndex(x => x.CodigoPatrimonial)
            .IsUnique();
    }
}