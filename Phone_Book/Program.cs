using Microsoft.EntityFrameworkCore;
using Phone_Book.Data;

var builder = WebApplication.CreateBuilder(args);

// ─── Services ────────────────────────────────────────────────────────────────

// Controllers
builder.Services.AddControllers();

// MySQL via EF Core (Pomelo)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

// HttpClient (used in EmployeesController to call Singer image API)
builder.Services.AddHttpClient();

// CORS — allow all origins for development
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader());
});

// Swagger / OpenAPI
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new()
    {
        Title = "ABC Phone Book API",
        Version = "v1",
        Description = "Employee Phone Book REST API for ABC Company"
    });
});

// ─── Pipeline ────────────────────────────────────────────────────────────────

var app = builder.Build();

// Always show Swagger (useful in dev and review)
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "ABC Phone Book API v1");
    c.RoutePrefix = string.Empty; // Swagger at root: http://localhost:PORT/
});

app.UseCors("AllowAll");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
