using EcoTrack.Api.Data;
using EcoTrack.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace EcoTrack.Tests.Controllers
{
    /// <summary>
    /// Integration Tests for ActivitiesController (6.4 Integration Testing)
    /// Uses EF Core InMemory database to test controller + data layer without SQL Server.
    /// </summary>
    public class ActivitiesControllerTests : IDisposable
    {
        private readonly AppDbContext _context;
        private readonly ActivitiesController _controller;

        public ActivitiesControllerTests()
        {
            var options = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;

            _context = new AppDbContext(options);
            _controller = new ActivitiesController(_context);
        }

        // TC-I-01: POST /api/activities saves activity and returns 200 OK
        [Fact]
        public async Task PostActivity_ValidActivity_ReturnsOkAndSaves()
        {
            // Arrange
            var activity = new Activity
            {
                UserId = "user-123",
                Type = "Streaming",
                ServiceName = "YouTube",
                Duration = 60,
                CarbonProduced = 0.036,
                Source = "manual",
                Timestamp = DateTime.UtcNow
            };

            // Act
            var result = await _controller.PostActivity(activity);

            // Assert
            var okResult = Assert.IsType<OkObjectResult>(result);
            Assert.NotNull(okResult.Value);
            Assert.Equal(1, await _context.Activities.CountAsync());
        }

        // TC-I-02: GET /api/activities/user/{userId} returns only matching user's activities
        [Fact]
        public async Task GetUserActivities_ReturnsOnlyMatchingUser()
        {
            // Arrange: Seed activities for two different users
            _context.Activities.AddRange(
                new Activity { UserId = "user-A", Type = "Streaming", ServiceName = "Netflix", Duration = 30, CarbonProduced = 0.02, Timestamp = DateTime.UtcNow },
                new Activity { UserId = "user-A", Type = "Browsing",  ServiceName = "Google",  Duration = 15, CarbonProduced = 0.01, Timestamp = DateTime.UtcNow.AddMinutes(-10) },
                new Activity { UserId = "user-B", Type = "Streaming", ServiceName = "Spotify", Duration = 20, CarbonProduced = 0.005, Timestamp = DateTime.UtcNow }
            );
            await _context.SaveChangesAsync();

            // Act
            var result = await _controller.GetUserActivities("user-A");

            // Assert
            var okResult = Assert.IsType<ActionResult<IEnumerable<Activity>>>(result);
            var activities = Assert.IsAssignableFrom<IEnumerable<Activity>>(okResult.Value);
            var list = activities.ToList();
            Assert.Equal(2, list.Count);
            Assert.All(list, a => Assert.Equal("user-A", a.UserId));
        }

        // TC-I-03: GET returns activities in descending timestamp order
        [Fact]
        public async Task GetUserActivities_ReturnsDescendingOrder()
        {
            // Arrange
            _context.Activities.AddRange(
                new Activity { UserId = "user-C", Type = "Streaming", Duration = 10, CarbonProduced = 0.01, Timestamp = DateTime.UtcNow.AddHours(-2) },
                new Activity { UserId = "user-C", Type = "Browsing",  Duration = 5,  CarbonProduced = 0.005, Timestamp = DateTime.UtcNow.AddHours(-1) },
                new Activity { UserId = "user-C", Type = "Streaming", Duration = 20, CarbonProduced = 0.02, Timestamp = DateTime.UtcNow }
            );
            await _context.SaveChangesAsync();

            // Act
            var result = await _controller.GetUserActivities("user-C");
            var activities = result.Value!.ToList();

            // Assert: first item should be the most recent
            Assert.True(activities[0].Timestamp >= activities[1].Timestamp);
            Assert.True(activities[1].Timestamp >= activities[2].Timestamp);
        }

        // TC-I-04: DELETE /api/activities/{id} removes existing activity
        [Fact]
        public async Task DeleteActivity_ExistingId_RemovesAndReturnsOk()
        {
            // Arrange
            var activity = new Activity { UserId = "user-D", Type = "Streaming", Duration = 30, CarbonProduced = 0.02, Timestamp = DateTime.UtcNow };
            _context.Activities.Add(activity);
            await _context.SaveChangesAsync();
            int savedId = activity.Id;

            // Act
            var result = await _controller.DeleteActivity(savedId);

            // Assert
            Assert.IsType<OkObjectResult>(result);
            Assert.Equal(0, await _context.Activities.CountAsync());
        }

        // TC-I-05: DELETE /api/activities/{id} with nonexistent ID returns 404
        [Fact]
        public async Task DeleteActivity_NonExistentId_ReturnsNotFound()
        {
            // Act
            var result = await _controller.DeleteActivity(9999);

            // Assert
            Assert.IsType<NotFoundResult>(result);
        }

        // TC-I-06: POST /api/activities/bulk with empty list returns 400 BadRequest
        [Fact]
        public async Task PostBulkActivities_EmptyList_ReturnsBadRequest()
        {
            // Arrange
            var request = new BulkActivityRequest { Activities = new List<Activity>() };

            // Act
            var result = await _controller.PostBulkActivities(request);

            // Assert
            Assert.IsType<BadRequestObjectResult>(result);
        }

        // TC-I-07: POST /api/activities/bulk saves multiple activities
        [Fact]
        public async Task PostBulkActivities_ValidList_SavesAllActivities()
        {
            // Arrange
            var request = new BulkActivityRequest
            {
                Activities = new List<Activity>
                {
                    new() { UserId = "user-E", Type = "Streaming", ServiceName = "YouTube", Duration = 30, CarbonProduced = 0.018, Source = "extension", Timestamp = DateTime.UtcNow },
                    new() { UserId = "user-E", Type = "Streaming", ServiceName = "Netflix",  Duration = 60, CarbonProduced = 0.04,  Source = "extension", Timestamp = DateTime.UtcNow.AddMinutes(-30) }
                }
            };

            // Act
            var result = await _controller.PostBulkActivities(request);

            // Assert
            Assert.IsType<OkObjectResult>(result);
            Assert.Equal(2, await _context.Activities.CountAsync());
        }

        // TC-I-08: GET /api/activities/user/{userId} with no activities returns empty list (not 404)
        [Fact]
        public async Task GetUserActivities_NoActivities_ReturnsEmptyList()
        {
            // Act
            var result = await _controller.GetUserActivities("non-existent-user");

            // Assert - should succeed with an empty collection, not throw
            var activities = result.Value;
            Assert.NotNull(activities);
            Assert.Empty(activities!);
        }

        public void Dispose()
        {
            _context.Dispose();
        }
    }
}
