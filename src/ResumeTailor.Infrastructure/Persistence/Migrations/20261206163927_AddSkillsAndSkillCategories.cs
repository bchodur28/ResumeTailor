using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ResumeTailor.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddSkillsAndSkillCategories : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "CategoryId",
                table: "Skill",
                type: "int",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "SkillCategory",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AccountId = table.Column<int>(type: "int", nullable: false),
                    Value = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SkillCategory", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SkillCategory_Account_AccountId",
                        column: x => x.AccountId,
                        principalTable: "Account",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Skill_CategoryId",
                table: "Skill",
                column: "CategoryId");

            migrationBuilder.CreateIndex(
                name: "IX_SkillCategory_AccountId_Value",
                table: "SkillCategory",
                columns: new[] { "AccountId", "Value" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Skill_SkillCategory_CategoryId",
                table: "Skill",
                column: "CategoryId",
                principalTable: "SkillCategory",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Skill_SkillCategory_CategoryId",
                table: "Skill");

            migrationBuilder.DropTable(
                name: "SkillCategory");

            migrationBuilder.DropIndex(
                name: "IX_Skill_CategoryId",
                table: "Skill");

            migrationBuilder.DropColumn(
                name: "CategoryId",
                table: "Skill");
        }
    }
}
