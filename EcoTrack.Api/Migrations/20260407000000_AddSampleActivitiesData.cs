using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EcoTrack.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddSampleActivitiesData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // February 2026 - 10 entries
            migrationBuilder.InsertData(
                table: "Activities",
                columns: new[] { "Id", "UserId", "Type", "ServiceName", "Duration", "CarbonProduced", "Timestamp", "Source" },
                values: new object[,]
                {
                    { 1, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Streaming", "YouTube", 45.0, 0.585, new DateTime(2026, 2, 1, 14, 30, 0, 0, DateTimeKind.Utc), "extension" },
                    { 2, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Music", "Spotify", 30.0, 0.006, new DateTime(2026, 2, 3, 9, 15, 0, 0, DateTimeKind.Utc), "extension" },
                    { 3, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Email", "Gmail", 15.0, 0.003, new DateTime(2026, 2, 5, 11, 45, 0, 0, DateTimeKind.Utc), "extension" },
                    { 4, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Communication", "WhatsApp", 20.0, 0.0048, new DateTime(2026, 2, 7, 16, 20, 0, 0, DateTimeKind.Utc), "extension" },
                    { 5, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Browsing", "Google Search", 25.0, 0.005, new DateTime(2026, 2, 9, 13, 10, 0, 0, DateTimeKind.Utc), "extension" },
                    { 6, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Streaming", "Netflix", 60.0, 0.78, new DateTime(2026, 2, 11, 20, 0, 0, 0, DateTimeKind.Utc), "extension" },
                    { 7, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Music", "Spotify", 35.0, 0.007, new DateTime(2026, 2, 13, 8, 30, 0, 0, DateTimeKind.Utc), "extension" },
                    { 8, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Email", "Gmail", 18.0, 0.0036, new DateTime(2026, 2, 15, 10, 15, 0, 0, DateTimeKind.Utc), "extension" },
                    { 9, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Communication", "WhatsApp", 22.0, 0.00528, new DateTime(2026, 2, 17, 15, 45, 0, 0, DateTimeKind.Utc), "extension" },
                    { 10, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Browsing", "Google Search", 28.0, 0.0056, new DateTime(2026, 2, 19, 12, 30, 0, 0, DateTimeKind.Utc), "extension" }
                });

            // March 2026 - 10 entries
            migrationBuilder.InsertData(
                table: "Activities",
                columns: new[] { "Id", "UserId", "Type", "ServiceName", "Duration", "CarbonProduced", "Timestamp", "Source" },
                values: new object[,]
                {
                    { 11, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Streaming", "YouTube", 50.0, 0.65, new DateTime(2026, 3, 1, 14, 30, 0, 0, DateTimeKind.Utc), "extension" },
                    { 12, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Music", "Spotify", 40.0, 0.008, new DateTime(2026, 3, 3, 9, 15, 0, 0, DateTimeKind.Utc), "extension" },
                    { 13, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Email", "Gmail", 20.0, 0.004, new DateTime(2026, 3, 5, 11, 45, 0, 0, DateTimeKind.Utc), "extension" },
                    { 14, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Communication", "WhatsApp", 25.0, 0.006, new DateTime(2026, 3, 7, 16, 20, 0, 0, DateTimeKind.Utc), "extension" },
                    { 15, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Browsing", "Google Search", 30.0, 0.006, new DateTime(2026, 3, 9, 13, 10, 0, 0, DateTimeKind.Utc), "extension" },
                    { 16, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Streaming", "Netflix", 75.0, 0.975, new DateTime(2026, 3, 11, 20, 0, 0, 0, DateTimeKind.Utc), "extension" },
                    { 17, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Music", "Spotify", 45.0, 0.009, new DateTime(2026, 3, 13, 8, 30, 0, 0, DateTimeKind.Utc), "extension" },
                    { 18, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Email", "Gmail", 16.0, 0.0032, new DateTime(2026, 3, 15, 10, 15, 0, 0, DateTimeKind.Utc), "extension" },
                    { 19, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Communication", "WhatsApp", 28.0, 0.00672, new DateTime(2026, 3, 17, 15, 45, 0, 0, DateTimeKind.Utc), "extension" },
                    { 20, "3666467d-99fe-4016-8f6e-353bb0b5a6a2", "Browsing", "Google Search", 32.0, 0.0064, new DateTime(2026, 3, 19, 12, 30, 0, 0, DateTimeKind.Utc), "extension" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Remove the sample data
            migrationBuilder.DeleteData(
                table: "Activities",
                keyColumn: "Id",
                keyValues: new object[] { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 });
        }
    }
}