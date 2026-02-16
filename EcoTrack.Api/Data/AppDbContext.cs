using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using EcoTrack.Api.Models;

namespace EcoTrack.Api.Data
{
    // Inherit from IdentityDbContext to include User tables
    public class AppDbContext : IdentityDbContext<IdentityUser>
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Activity> Activities { get; set; }
        public DbSet<UserSettings> UserSettings { get; set; }
        public DbSet<DailySummary> DailySummaries { get; set; }
    }
}
