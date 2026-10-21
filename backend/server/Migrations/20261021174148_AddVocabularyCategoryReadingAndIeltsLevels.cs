using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace server.Migrations
{
    /// <inheritdoc />
    public partial class AddVocabularyCategoryReadingAndIeltsLevels : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Category",
                table: "Vocabularies",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Reading",
                table: "Vocabularies",
                type: "text",
                nullable: true);

            migrationBuilder.InsertData(
                table: "Levels",
                columns: new[] { "Id", "Code", "Description", "ExamId" },
                values: new object[,]
                {
                    { 10, "beginner", "IELTS Beginner (3.0 - 4.5)", 1 },
                    { 11, "intermediate", "IELTS Intermediate (5.0 - 6.0)", 1 },
                    { 12, "advanced", "IELTS Advanced (6.5 - 7.5)", 1 },
                    { 13, "expert", "IELTS Expert (8.0 - 9.0)", 1 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Levels",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Levels",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Levels",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Levels",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DropColumn(
                name: "Category",
                table: "Vocabularies");

            migrationBuilder.DropColumn(
                name: "Reading",
                table: "Vocabularies");
        }
    }
}
