using System;
using GameStore.Data;
using GameStore.Dtos;
using GameStore.Entity;
using GameStore.Mappings;
using Microsoft.EntityFrameworkCore;

namespace GameStore.EndPoints;

public static class GenreEndpoints
{
public static RouteGroupBuilder MapGenreEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("genres");
        group.MapGet("/", async (AppDbContext dbcontext) =>
        await dbcontext.Genres.Select(genre=> genre.ToDto()).AsNoTracking().ToListAsync());
        return group;
    }
}
