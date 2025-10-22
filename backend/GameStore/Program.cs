using GameStore.Data;
using GameStore.EndPoints;

var builder = WebApplication.CreateBuilder(args);

// Add CORS services
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:5173") // React/Vite default port
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Database connection as before
var Constr = builder.Configuration.GetConnectionString("defaultConnection");
builder.Services.AddSqlServer<AppDbContext>(Constr);

var app = builder.Build();

// Middleware for CORS must be added before endpoint mapping
app.UseCors("AllowReactApp");

app.MapGameEndpoints();
app.MapGenreEndpoints();

await app.MigrateDbAsnyc();

app.Run();
