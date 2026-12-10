using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ResumeTailor.Domain.Library;

namespace ResumeTailor.Infrastructure.Persistence.Configurations.Library;

public sealed class LibraryAiMetaDataConfiguration : IEntityTypeConfiguration<LibraryAiMetaData>
{
    public void Configure(EntityTypeBuilder<LibraryAiMetaData> builder)
    {
        builder.ToTable(nameof(LibraryAiMetaData));

        builder.HasKey(x => x.Id);

        builder.Property(x => x.LibraryGenerationOperationId)
            .IsRequired();

        builder.Property(x => x.Model)
            .HasMaxLength(100)
            .IsRequired();

        builder.Property(x => x.InputTokens)
            .IsRequired();

        builder.Property(x => x.OutputTokens)
            .IsRequired();

        builder.Property(x => x.TotalTokens)
            .IsRequired();

        builder.Property(x => x.Cost)
            .HasPrecision(18, 10)
            .IsRequired();
    }
}
