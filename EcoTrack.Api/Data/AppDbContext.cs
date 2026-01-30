using Microsoft.EntityFrameworkCore;
using EcoTrack.Api.Models;

namespace EcoTrack.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Activity> Activities { get; set; }
        // We will add Users and Goals here later
    }
}