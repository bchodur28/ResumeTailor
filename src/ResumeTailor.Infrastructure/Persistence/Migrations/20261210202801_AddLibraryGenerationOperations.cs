using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ResumeTailor.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddLibraryGenerationOperations : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "LibraryGenerationOperation",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AccountId = table.Column<int>(type: "int", nullable: false),
                    RequestId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    RequestHash = table.Column<string>(type: "nvarchar(64)", maxLength: 64, nullable: false),
                    Type = table.Column<int>(type: "int", nullable: false),
                    Status = table.Column<int>(type: "int", nullable: false),
                    LibraryBulletId = table.Column<int>(type: "int", nullable: true),
                    LibrarySummaryId = table.Column<int>(type: "int", nullable: true),
                    LeaseToken = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    LeaseExpiresAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LibraryGenerationOperation", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LibraryGenerationOperation_Account_AccountId",
                        column: x => x.AccountId,
                        principalTable: "Account",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "LibraryAiMetaData",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    LibraryGenerationOperationId = table.Column<int>(type: "int", nullable: false),
                    Model = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    InputTokens = table.Column<int>(type: "int", nullable: false),
                    OutputTokens = table.Column<int>(type: "int", nullable: false),
                    TotalTokens = table.Column<int>(type: "int", nullable: false),
                    Cost = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LibraryAiMetaData", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LibraryAiMetaData_LibraryGenerationOperation_LibraryGenerationOperationId",
                        column: x => x.LibraryGenerationOperationId,
                        principalTable: "LibraryGenerationOperation",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_LibraryAiMetaData_LibraryGenerationOperationId",
                table: "LibraryAiMetaData",
                column: "LibraryGenerationOperationId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_LibraryGenerationOperation_AccountId_RequestId",
                table: "LibraryGenerationOperation",
                columns: new[] { "AccountId", "RequestId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_LibraryGenerationOperation_AccountId_Type",
                table: "LibraryGenerationOperation",
                columns: new[] { "AccountId", "Type" },
                unique: true,
                filter: "[Status] = 0 AND [Type] = 0");

            migrationBuilder.CreateIndex(
                name: "IX_LibraryGenerationOperation_AccountId_Type_CreatedDate",
                table: "LibraryGenerationOperation",
                columns: new[] { "AccountId", "Type", "CreatedDate" });

            migrationBuilder.CreateIndex(
                name: "IX_LibraryGenerationOperation_Status_LeaseExpiresAt",
                table: "LibraryGenerationOperation",
                columns: new[] { "Status", "LeaseExpiresAt" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "LibraryAiMetaData");

            migrationBuilder.DropTable(
                name: "LibraryGenerationOperation");
        }
    }
}
