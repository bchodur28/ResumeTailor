using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ResumeTailor.Domain.Library;

namespace ResumeTailor.Infrastructure.Persistence.Configurations.Library;

public class LibraryHeaderConfiguration : IEntityTypeConfiguration<LibraryHeader>
{
    public void Configure(EntityTypeBuilder<LibraryHeader> builder)
    {
        builder.ToTable(nameof(LibraryHeader));
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Email)
            .HasMaxLength(200)
            .IsRequired();

        builder.Property(x => x.DisplayName)
            .HasMaxLength(100)
            .IsRequired();

        builder.Property(x => x.PhoneNumber)
            .HasMaxLength(20);

        builder.Property(x => x.Location)
            .HasMaxLength(100)
            .IsRequired();

        builder.Property(a => a.DateFormat)
            .HasConversion<string>()
            .HasMaxLength(30);


        //Foreign key relationships
        builder.HasMany(x => x.PersonalLinks)
            .WithOne()
            .HasForeignKey(x => x.LibraryHeaderId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.Titles)
            .WithOne()
            .HasForeignKey(x => x.LibraryHeaderId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.Skills)
            .WithOne()
            .HasForeignKey(x => x.LibraryHeaderId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.SkillCategories)
            .WithOne()
            .HasForeignKey(x => x.LibraryHeaderId)
            .OnDelete(DeleteBehavior.Cascade);


        // Navigation properties
        builder.Navigation(x => x.PersonalLinks)
            .UsePropertyAccessMode(PropertyAccessMode.Field);

        builder.Navigation(x => x.Titles)
            .UsePropertyAccessMode(PropertyAccessMode.Field);

        builder.Navigation(x => x.Skills)
            .UsePropertyAccessMode(PropertyAccessMode.Field);

        builder.Navigation(x => x.SkillCategories)
            .UsePropertyAccessMode(PropertyAccessMode.Field);
    }
}
