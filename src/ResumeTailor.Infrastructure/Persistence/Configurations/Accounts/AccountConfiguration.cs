using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ResumeTailor.Domain.Accounts;
using ResumeTailor.Domain.Library;
using ResumeTailor.Domain.Profile;
using ResumeTailor.Domain.Resumes;


namespace ResumeTailor.Infrastructure.Persistence.Configurations.Accounts;

internal sealed class AccountConfiguration : IEntityTypeConfiguration<Account>
{
    public void Configure(EntityTypeBuilder<Account> builder)
    {
        builder.ToTable(nameof(Account));
        builder.HasKey(x => x.Id);

        builder.HasIndex(x => x.Auth0UserId)
            .IsUnique();

        builder.Property(x => x.Auth0UserId)
            .IsRequired()
            .HasMaxLength(100);


        builder.HasOne<LibraryHeader>()
            .WithOne()
            .HasForeignKey<LibraryHeader>(header => header.AccountId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany<LibraryExperience>()
            .WithOne()
            .HasForeignKey(experience => experience.AccountId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany<LibraryEducation>()
            .WithOne()
            .HasForeignKey(education => education.AccountId)
            .OnDelete(DeleteBehavior.Cascade);


        builder.HasOne(a => a.CreditWallet)
            .WithOne(w => w.Account)
            .HasForeignKey<CreditWallet>(w => w.AccountId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.HasMany<LibraryGenerationOperation>()
            .WithOne()
            .HasForeignKey(x => x.AccountId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany<ResumeGenerationOperation>()
            .WithOne()
            .HasForeignKey(x => x.AccountId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
