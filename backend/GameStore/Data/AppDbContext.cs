using System;
using GameStore.Entity;
using Microsoft.EntityFrameworkCore;

namespace GameStore.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
public DbSet<Game> Games => Set<Game>();
    public DbSet<Genre> Genres => Set<Genre>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Genre>().HasData(
new { Id = 1, Name = "Racing" },
new { Id = 2, Name = "Sports" },
new { Id = 3, Name = "RolePlaying" },
new{ Id = 4 ,Name="Fps"}
    );
    }

}
