using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EcoTrack.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddSourceToActivity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Source",
                table: "Activities",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Source",
                table: "Activities");
        }
    }
}
