using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ResumeTailor.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class SeparateLibraryHeaderFromAccount : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PersonalLink_Account_AccountId",
                table: "PersonalLink");

            migrationBuilder.DropForeignKey(
                name: "FK_Skill_Account_AccountId",
                table: "Skill");

            migrationBuilder.DropForeignKey(
                name: "FK_SkillCategory_Account_AccountId",
                table: "SkillCategory");

            migrationBuilder.DropForeignKey(
                name: "FK_Title_Account_AccountId",
                table: "Title");

            migrationBuilder.CreateTable(
                name: "LibraryHeader",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AccountId = table.Column<int>(type: "int", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    DisplayName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PhoneNumber = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Location = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Summary = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    DateFormat = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LibraryHeader", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LibraryHeader_Account_AccountId",
                        column: x => x.AccountId,
                        principalTable: "Account",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.Sql("""
                EXEC(N'SET IDENTITY_INSERT [LibraryHeader] ON;
                INSERT INTO [LibraryHeader]
                    ([Id], [AccountId], [Email], [DisplayName], [PhoneNumber],
                     [Location], [Summary], [DateFormat], [CreatedDate], [UpdatedDate])
                SELECT [Id], [Id], [Email], [DisplayName], [PhoneNumber],
                       [Location], [Summary], [DateFormat], [CreatedDate], [UpdatedDate]
                FROM [Account];
                SET IDENTITY_INSERT [LibraryHeader] OFF;');
                """);

            migrationBuilder.RenameColumn(
                name: "AccountId",
                table: "Title",
                newName: "LibraryHeaderId");

            migrationBuilder.RenameIndex(
                name: "IX_Title_AccountId",
                table: "Title",
                newName: "IX_Title_LibraryHeaderId");

            migrationBuilder.RenameColumn(
                name: "AccountId",
                table: "SkillCategory",
                newName: "LibraryHeaderId");

            migrationBuilder.RenameIndex(
                name: "IX_SkillCategory_AccountId_Value",
                table: "SkillCategory",
                newName: "IX_SkillCategory_LibraryHeaderId_Value");

            migrationBuilder.RenameColumn(
                name: "AccountId",
                table: "Skill",
                newName: "LibraryHeaderId");

            migrationBuilder.RenameIndex(
                name: "IX_Skill_AccountId",
                table: "Skill",
                newName: "IX_Skill_LibraryHeaderId");

            migrationBuilder.RenameColumn(
                name: "AccountId",
                table: "PersonalLink",
                newName: "LibraryHeaderId");

            migrationBuilder.RenameIndex(
                name: "IX_PersonalLink_AccountId",
                table: "PersonalLink",
                newName: "IX_PersonalLink_LibraryHeaderId");

            migrationBuilder.DropColumn(
                name: "DateFormat",
                table: "Account");

            migrationBuilder.DropColumn(
                name: "DisplayName",
                table: "Account");

            migrationBuilder.DropColumn(
                name: "Email",
                table: "Account");

            migrationBuilder.DropColumn(
                name: "Location",
                table: "Account");

            migrationBuilder.DropColumn(
                name: "PhoneNumber",
                table: "Account");

            migrationBuilder.DropColumn(
                name: "Summary",
                table: "Account");

            migrationBuilder.CreateIndex(
                name: "IX_Account_Auth0UserId",
                table: "Account",
                column: "Auth0UserId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_LibraryHeader_AccountId",
                table: "LibraryHeader",
                column: "AccountId",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_PersonalLink_LibraryHeader_LibraryHeaderId",
                table: "PersonalLink",
                column: "LibraryHeaderId",
                principalTable: "LibraryHeader",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_ResumeGenerationOperation_Account_AccountId",
                table: "ResumeGenerationOperation",
                column: "AccountId",
                principalTable: "Account",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Skill_LibraryHeader_LibraryHeaderId",
                table: "Skill",
                column: "LibraryHeaderId",
                principalTable: "LibraryHeader",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_SkillCategory_LibraryHeader_LibraryHeaderId",
                table: "SkillCategory",
                column: "LibraryHeaderId",
                principalTable: "LibraryHeader",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Title_LibraryHeader_LibraryHeaderId",
                table: "Title",
                column: "LibraryHeaderId",
                principalTable: "LibraryHeader",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PersonalLink_LibraryHeader_LibraryHeaderId",
                table: "PersonalLink");

            migrationBuilder.DropForeignKey(
                name: "FK_ResumeGenerationOperation_Account_AccountId",
                table: "ResumeGenerationOperation");

            migrationBuilder.DropForeignKey(
                name: "FK_Skill_LibraryHeader_LibraryHeaderId",
                table: "Skill");

            migrationBuilder.DropForeignKey(
                name: "FK_SkillCategory_LibraryHeader_LibraryHeaderId",
                table: "SkillCategory");

            migrationBuilder.DropForeignKey(
                name: "FK_Title_LibraryHeader_LibraryHeaderId",
                table: "Title");

            migrationBuilder.DropIndex(
                name: "IX_Account_Auth0UserId",
                table: "Account");

            migrationBuilder.AddColumn<string>(
                name: "DateFormat",
                table: "Account",
                type: "nvarchar(30)",
                maxLength: 30,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DisplayName",
                table: "Account",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Email",
                table: "Account",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Location",
                table: "Account",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "PhoneNumber",
                table: "Account",
                type: "nvarchar(20)",
                maxLength: 20,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Summary",
                table: "Account",
                type: "nvarchar(max)",
                nullable: true);

            // The old model requires a header for every account. Refuse a
            // lossy rollback if new accounts have not completed onboarding.
            migrationBuilder.Sql("""
                EXEC(N'IF EXISTS (SELECT 1 FROM [Account] a
                    WHERE NOT EXISTS (SELECT 1 FROM [LibraryHeader] h WHERE h.AccountId = a.Id))
                    THROW 51000, ''Cannot roll back: an account has no library header.'', 1;');
                """);

            migrationBuilder.Sql("""
                EXEC(N'UPDATE a SET
                    a.Email = h.Email, a.DisplayName = h.DisplayName,
                    a.PhoneNumber = h.PhoneNumber, a.Location = h.Location,
                    a.Summary = h.Summary, a.DateFormat = h.DateFormat
                FROM [Account] a JOIN [LibraryHeader] h ON h.AccountId = a.Id;');
                """);

            migrationBuilder.DropIndex(
                name: "IX_SkillCategory_LibraryHeaderId_Value",
                table: "SkillCategory");

            migrationBuilder.Sql("""
                EXEC(N'UPDATE t SET t.LibraryHeaderId = h.AccountId
                FROM [Title] t JOIN [LibraryHeader] h ON h.Id = t.LibraryHeaderId;
                UPDATE p SET p.LibraryHeaderId = h.AccountId
                FROM [PersonalLink] p JOIN [LibraryHeader] h ON h.Id = p.LibraryHeaderId;
                UPDATE s SET s.LibraryHeaderId = h.AccountId
                FROM [Skill] s JOIN [LibraryHeader] h ON h.Id = s.LibraryHeaderId;
                UPDATE c SET c.LibraryHeaderId = h.AccountId
                FROM [SkillCategory] c JOIN [LibraryHeader] h ON h.Id = c.LibraryHeaderId;');
                """);

            migrationBuilder.RenameColumn(
                name: "LibraryHeaderId",
                table: "Title",
                newName: "AccountId");

            migrationBuilder.RenameIndex(
                name: "IX_Title_LibraryHeaderId",
                table: "Title",
                newName: "IX_Title_AccountId");

            migrationBuilder.RenameColumn(
                name: "LibraryHeaderId",
                table: "SkillCategory",
                newName: "AccountId");

            migrationBuilder.RenameColumn(
                name: "LibraryHeaderId",
                table: "Skill",
                newName: "AccountId");

            migrationBuilder.RenameIndex(
                name: "IX_Skill_LibraryHeaderId",
                table: "Skill",
                newName: "IX_Skill_AccountId");

            migrationBuilder.RenameColumn(
                name: "LibraryHeaderId",
                table: "PersonalLink",
                newName: "AccountId");

            migrationBuilder.RenameIndex(
                name: "IX_PersonalLink_LibraryHeaderId",
                table: "PersonalLink",
                newName: "IX_PersonalLink_AccountId");

            migrationBuilder.CreateIndex(
                name: "IX_SkillCategory_AccountId_Value",
                table: "SkillCategory",
                columns: new[] { "AccountId", "Value" },
                unique: true);

            migrationBuilder.DropTable(
                name: "LibraryHeader");

            migrationBuilder.AddForeignKey(
                name: "FK_PersonalLink_Account_AccountId",
                table: "PersonalLink",
                column: "AccountId",
                principalTable: "Account",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Skill_Account_AccountId",
                table: "Skill",
                column: "AccountId",
                principalTable: "Account",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_SkillCategory_Account_AccountId",
                table: "SkillCategory",
                column: "AccountId",
                principalTable: "Account",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Title_Account_AccountId",
                table: "Title",
                column: "AccountId",
                principalTable: "Account",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
