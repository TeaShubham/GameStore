using System;
using System.ComponentModel.DataAnnotations;

namespace GameStore.Entity;

public class Genre
{
public int Id { get; set; }
    [Required]
    public required string Name { get; set; }
    
}
