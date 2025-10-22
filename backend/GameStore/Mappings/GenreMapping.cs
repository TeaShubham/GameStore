using System;
using GameStore.Dtos;
using GameStore.Entity;

namespace GameStore.Mappings;

public static class GenreMapping
{
public static GenreDto ToDto(this Genre genre)
    {
        return new GenreDto(genre.Id, genre.Name);
    }
}
