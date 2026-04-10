using EcoTrack.Api.Data;
using EcoTrack.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace EcoTrack.Tests.Controllers
{
    /// <summary>
    /// Integration Tests for AnalyticsController (6.4 Integration Testing)
    /// </summary>
    public class AnalyticsControllerTests : IDisposable
    {
        private readonly AppDbContext _context;
        private readonly AnalyticsController _controller;

        public AnalyticsControllerTests()
        {
            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;

            _context = new AppDbContext(options);
            _controller = new AnalyticsController(_context);
        }

        // TC-I-09: Analytics/summary returns correct total carbon for daily range
        [Fact]
        public async Task GetSummary_DailyRange_ReturnsCorrectTotals()
        {
            // Arrange: 2 activities within last 24 hours for user-X
            var userId = "user-analytics-daily";
            _context.Activities.AddRange(
                new Activity { UserId = userId, Type = "Streaming", Duration = 30, CarbonProduced = 0.5, Timestamp = DateTime.UtcNow.AddHours(-1) },
                new Activity { UserId = userId, Type = "Browsing",  Duration = 20, CarbonProduced = 0.2, Timestamp = DateTime.UtcNow.AddHours(-2) }
            );
            await _context.SaveChangesAsync();

            // Act
            var result = await _controller.GetSummary(userId, "daily");

            // Assert
            var ok = Assert.IsType<OkObjectResult>(result);
            var summary = ok.Value as IEnumerable<DateSummaryDto>;
            Assert.NotNull(summary);
            var totalCarbon = summary!.Sum(s => s.TotalCarbon);
            Assert.Equal(0.7, totalCarbon, 2);
        }

        // TC-I-10: Activities outside the selected range are excluded
        [Fact]
        public async Task GetSummary_WeeklyRange_ExcludesOldActivities()
        {
            // Arrange: one recent + one old (>7 days) activity
            var userId = "user-analytics-weekly";
            _context.Activities.AddRange(
                new Activity { UserId = userId, Type = "Streaming", Duration = 60, CarbonProduced = 1.0, Timestamp = DateTime.UtcNow.AddDays(-2) },
                new Activity { UserId = userId, Type = "Browsing",  Duration = 30, CarbonProduced = 0.5, Timestamp = DateTime.UtcNow.AddDays(-10) }
            );
            await _context.SaveChangesAsync();

            // Act
            var result = await _controller.GetSummary(userId, "weekly");

            // Assert: only recent activity in past 7 days
            var ok = Assert.IsType<OkObjectResult>(result);
            var summary = (ok.Value as IEnumerable<DateSummaryDto>)!.ToList();
            var totalCount = summary.Sum(s => s.ActivityCount);
            Assert.Equal(1, totalCount);
        }

        // TC-I-11: Empty data for user returns empty list (not error)
        [Fact]
        public async Task GetSummary_NoActivities_ReturnsEmptyList()
        {
            // Act
            var result = await _controller.GetSummary("no-activity-user", "monthly");

            // Assert
            var ok = Assert.IsType<OkObjectResult>(result);
            var summary = ok.Value as IEnumerable<DateSummaryDto>;
            Assert.NotNull(summary);
            Assert.Empty(summary!);
        }

        // TC-I-12: Analytics correctly groups activities by date
        [Fact]
        public async Task GetSummary_MultipleDays_GroupsByDate()
        {
            // Arrange: 2 activities on day 1 and 1 on day 2
            var userId = "user-analytics-grouping";
            var day1 = DateTime.UtcNow.AddDays(-2).Date.AddHours(10);
            var day2 = DateTime.UtcNow.AddDays(-1).Date.AddHours(10);

            _context.Activities.AddRange(
                new Activity { UserId = userId, Type = "Streaming", Duration = 30, CarbonProduced = 0.5, Timestamp = day1 },
                new Activity { UserId = userId, Type = "Browsing",  Duration = 15, CarbonProduced = 0.2, Timestamp = day1.AddHours(3) },
                new Activity { UserId = userId, Type = "Streaming", Duration = 60, CarbonProduced = 1.0, Timestamp = day2 }
            );
            await _context.SaveChangesAsync();

            // Act
            var result = await _controller.GetSummary(userId, "weekly");
            var ok = Assert.IsType<OkObjectResult>(result);
            var summary = (ok.Value as IEnumerable<DateSummaryDto>)!.OrderBy(s => s.Label).ToList();

            // Assert: 2 date-grouped entries
            Assert.Equal(2, summary.Count);
            Assert.Equal(2, summary[0].ActivityCount); // day1 has 2 activities
            Assert.Equal(1, summary[1].ActivityCount); // day2 has 1 activity
        }

        public void Dispose()
        {
            _context.Dispose();
        }
    }
}
