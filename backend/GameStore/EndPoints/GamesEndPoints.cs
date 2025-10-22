using System;
using GameStore.Data;
using GameStore.Dtos;
using GameStore.Entity;
using GameStore.Mappings;
using Microsoft.EntityFrameworkCore;

namespace GameStore.EndPoints;

public static class GamesEndPoints
{
    const string refPath = "getGame";
    public static RouteGroupBuilder MapGameEndpoints(this WebApplication app)
    {
        var group=app.MapGroup("games").WithParameterValidation();
        group.MapGet("/", async(AppDbContext dbContext) =>
        
            await dbContext.Games.Include(game=>game.Genre).Select(game=>game.toGameSummaryDto())
            .AsNoTracking().ToListAsync()

        );

        group.MapGet("/{id}", async(int id,AppDbContext dbContext) =>
        {
            Game? game= await dbContext.Games.FindAsync(id);
            if (game == null)
            {
                return Results.NotFound();
            }
            else
            {
                return Results.Ok(game.toGameDetailsDto());
            }
        }).WithName(refPath);

        group.MapPost("/", async(CreateGameDto gameReceived, AppDbContext dbContext) =>
        {
            Game game = gameReceived.toEntity();
            
            dbContext.Games.Add(game);
            await dbContext.SaveChangesAsync();
     return Results.CreatedAtRoute(refPath, new { id = game.Id }, game.toGameDetailsDto());
        });

        group.MapPut("/{id}",async (int id, UpdateGameDto gameToBeUpdated, AppDbContext dbContext) =>
        {
            var existingGame= await dbContext.Games.FindAsync(id);
            if (existingGame is null)
            {
                return Results.NotFound();
            }
             dbContext.Entry(existingGame).CurrentValues.SetValues(gameToBeUpdated.toEntity(id));
            await dbContext.SaveChangesAsync();
            return Results.NoContent();

        });

        group.MapDelete("/{id}", async(int id,AppDbContext dbContext) =>
        {

           await dbContext.Games.Where(game => game.Id == id).ExecuteDeleteAsync();
            return Results.NoContent();
        }

        );

        return group;  }
}

