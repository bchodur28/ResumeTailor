using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ResumeTailor.Domain.Library;
using ResumeTailor.Domain.Profile;


namespace ResumeTailor.Infrastructure.Persistence.Configurations.Accounts
{
    internal sealed class AccountConfiguration : IEntityTypeConfiguration<Account>
    {
        public void Configure(EntityTypeBuilder<Account> builder)
        {
            builder.ToTable(nameof(Account));
            builder.HasKey(x => x.Id);

            builder.Property(x => x.Auth0UserId)
                .IsRequired()
                .HasMaxLength(100);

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
                .HasForeignKey(x => x.AccountId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasMany(x => x.Titles)
                .WithOne()
                .HasForeignKey(x => x.AccountId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasMany(x => x.Skills)
                .WithOne()
                .HasForeignKey(x => x.AccountId)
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
                .HasForeignKey<CreditWallet>(w => w.AccountId);

            builder.HasOne(a => a.CreditWallet)
                .WithOne(w => w.Account)
                .HasForeignKey<CreditWallet>(w => w.AccountId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasMany(x => x.Skills)
                .WithOne()
                .HasForeignKey(x => x.AccountId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasMany(x => x.SkillCategories)
                .WithOne()
                .HasForeignKey(x => x.AccountId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasMany<LibraryGenerationOperation>()
                .WithOne()
                .HasForeignKey(x => x.AccountId)
                .OnDelete(DeleteBehavior.Cascade);

            //Navigation properties
            builder.Navigation(x => x.PersonalLinks)
                .UsePropertyAccessMode(PropertyAccessMode.Field);

            builder.Navigation(x => x.Titles)
                .UsePropertyAccessMode(PropertyAccessMode.Field);
        }
    }
}
