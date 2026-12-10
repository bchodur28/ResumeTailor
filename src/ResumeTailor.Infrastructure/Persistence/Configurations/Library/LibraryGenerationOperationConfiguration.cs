using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ResumeTailor.Domain.Library;
using System;
using System.Collections.Generic;
using System.Text;

namespace ResumeTailor.Infrastructure.Persistence.Configurations.Library;

public class LibraryGenerationOperationConfiguration
    : IEntityTypeConfiguration<LibraryGenerationOperation>
{
    public void Configure(EntityTypeBuilder<LibraryGenerationOperation> builder)
    {
        builder.ToTable(nameof(LibraryGenerationOperation));

        builder.HasKey(x => x.Id);

        builder.Property(x => x.AccountId)
            .IsRequired();

        builder.Property(x => x.RequestId)
            .IsRequired();

        builder.Property(x => x.RequestHash)
            .HasMaxLength(64)
            .IsRequired();

        builder.Property(x => x.Type)
            .HasConversion<int>()
            .IsRequired();

        builder.Property(x => x.Status)
            .HasConversion<int>()
            .IsRequired();

        builder.Property(x => x.LibraryBulletId)
            .IsRequired(false);

        builder.Property(x => x.LibrarySummaryId)
            .IsRequired(false);

        builder.Property(x => x.LeaseToken)
            .IsRequired();

        builder.Property(x => x.LeaseExpiresAt)
            .IsRequired();

        builder.Property<byte[]>("RowVersion")
            .IsRowVersion();

        // Prevent duplicate requests.
        builder.HasIndex(x => new
        {
            x.AccountId,
            x.RequestId
        })
        .IsUnique();

        // Support usage tracking and usage limits.
        builder.HasIndex(x => new
        {
            x.AccountId,
            x.Type,
            x.CreatedDate
        });

        // Support recovery of expired operations.
        builder.HasIndex(x => new
        {
            x.Status,
            x.LeaseExpiresAt
        });

        // Allow only one active skill generation per account.
        builder.HasIndex(x => new
        {
            x.AccountId,
            x.Type
        })
        .IsUnique()
        .HasFilter(
            $"[Status] = {(int)LibraryGenerationStatus.Generating} " +
            $"AND [Type] = {(int)LibraryGenerationType.GenerateSkills}");

        builder.HasOne(x => x.AiMetaData)
            .WithOne()
            .HasForeignKey<LibraryAiMetaData>(x => x.LibraryGenerationOperationId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
