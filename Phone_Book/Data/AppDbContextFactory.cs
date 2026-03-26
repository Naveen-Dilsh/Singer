using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Phone_Book.Data
{
    // This class is used only by EF Core CLI tools (migrations).
    // It does NOT require a live database connection.
    public class AppDbContextFactory : IDesignTimeDbContextFactory<AppDbContext>
    {
        public AppDbContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<AppDbContext>();

            // Use a placeholder connection string — only for generating migrations
            optionsBuilder.UseMySql(
                "Server=localhost;Port=3306;Database=phonebook_db;User=root;Password=root1234;AllowPublicKeyRetrieval=true;SslMode=none;",
                ServerVersion.Parse("9.6.0-mysql"));

            return new AppDbContext(optionsBuilder.Options);
        }
    }
}
