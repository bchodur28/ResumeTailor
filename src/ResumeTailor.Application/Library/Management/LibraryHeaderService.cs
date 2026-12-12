using ResumeTailor.Application.Common.Exceptions;
using ResumeTailor.Application.Contracts.Library;
using ResumeTailor.Application.Library.Management.Interfaces;
using ResumeTailor.Application.Profile.Accounts.Interfaces;
using ResumeTailor.Domain.Library;


namespace ResumeTailor.Application.Library.Management
{
    public class LibraryHeaderService(
        IAccountRepository accountRepository,
        ILibraryHeaderRepository headerRepository) : ILibraryHeaderService
    {
        public async Task<LibraryHeaderResponse?> GetAsync(string auth0UserId, CancellationToken cancellationToken = default)
        {
            var accountId = await accountRepository.GetAccountIdByAuth0UserAsync(auth0UserId, cancellationToken)
                ?? throw new NotFoundException($"Account id was not found when updating.");

            var header = await headerRepository.GetByAccountIdAsync(accountId, cancellationToken);

            return header is null ? null : MapDomainToResponse(header);
        }

        public async Task CreateAsync(string auth0UserId, LibraryHeaderRequest request, CancellationToken cancellationToken = default)
        {
            var accountId = await accountRepository.GetAccountIdByAuth0UserAsync(auth0UserId, cancellationToken)
                ?? throw new NotFoundException("Account was not found.");

            var existingHeader = await headerRepository
                .GetByAccountIdAsync(accountId, cancellationToken);

            if (existingHeader is not null)
            {
                throw new InvalidOperationException("A library header already exists for this account.");
            }

            var libraryHeader = MapRequestToDomain(request, accountId);

            headerRepository.Add(libraryHeader);

            await headerRepository.SaveAsync(cancellationToken);
        }

        public async Task UpdateAsync(string auth0UserId, LibraryHeaderRequest request, CancellationToken cancellationToken = default)
        {
        
            var accountId = await accountRepository.GetAccountIdByAuth0UserAsync(auth0UserId, cancellationToken)
                ?? throw new NotFoundException($"Account id was not found when updating.");

            var libraryHeader = await headerRepository.GetByAccountIdForUpdatingAsync(accountId, cancellationToken)
                ?? throw new NotFoundException($"Library header was not found when updating.");

            libraryHeader.Update(
                email: request.Email,
                phoneNumber: request.PhoneNumber,
                displayName: request.DisplayName,
                location: request.Location,
                dateFormat: request.DateFormat,
                summary: request.Summary);

            SyncTitles(libraryHeader, request.Titles);
            SyncPersonalLinks(libraryHeader, request.PersonalLinks);
            SyncSkillCategories(libraryHeader, request.SkillCategories);
            SyncSkills(libraryHeader, request.Skills);


            await headerRepository.SaveAsync(cancellationToken);
        }

        private static void SyncSkillCategories(LibraryHeader header, IReadOnlyCollection<SkillCategoryRequest> requests)
        {
            var existisingRequestIds = requests
                .Where(rt => rt.Id.HasValue)
                .Select(rt => rt.Id!.Value)
                .ToHashSet();

            var skillCategoriesToDelete = header.SkillCategories
                .Where(t => !existisingRequestIds.Contains(t.Id))
                .ToList();

            foreach (var skillCategory in skillCategoriesToDelete)
            {
                header.RemoveSkillCategory(skillCategory.Id);
            }

            foreach (var request in requests)
            {
                if (request.Id.HasValue)
                {
                    var existingSkillCategory = header.SkillCategories.FirstOrDefault(t => t.Id == request.Id.Value)
                        ?? throw new NotFoundException($"Skill category with ID {request.Id.Value} was not found when updating.");
                    existingSkillCategory.Update(request.Value);
                } else
                {
                    header.AddSkillCategory(request.Value);
                }
            }
        }

        private static void SyncSkills(LibraryHeader header, IReadOnlyCollection<SkillRequest> requests)
        {
            var existisingRequestIds = requests
                .Where(rt => rt.Id.HasValue)
                .Select(rt => rt.Id!.Value)
                .ToHashSet();

            var skillsToDelete = header.Skills
                .Where(t => !existisingRequestIds.Contains(t.Id))
                .ToList();

            foreach (var skill in skillsToDelete)
            {
                header.RemoveSkill(skill);
            }

            foreach (var request in requests)
            {
                if (request.Id.HasValue)
                {
                    var existingSkill = header.Skills.FirstOrDefault(t => t.Id == request.Id.Value)
                        ?? throw new NotFoundException($"Skill with ID {request.Id.Value} was not found when updating.");

                    existingSkill.Update(request.Value);
                    header.SetSkillCategory(existingSkill.Id, request.CategoryId);
                } else
                {
                    header.AddSkill(request.Value, request.CategoryId);
                }
            }
        }

        private static void SyncTitles(LibraryHeader header, IReadOnlyCollection<TitleRequest> requests)
        {
            var existisngRequestIds = requests
                .Where(rt => rt.Id.HasValue)
                .Select(rt => rt.Id!.Value)
                .ToHashSet();

            var titlesToDelete = header.Titles
                .Where(t => !existisngRequestIds.Contains(t.Id))
                .ToList();

            foreach (var title in titlesToDelete)
            {
                header.RemoveTitle(title);
            }

            foreach (var request in requests)
            {
                if (request.Id.HasValue)
                {
                    var existingTitle = header.Titles.FirstOrDefault(t => t.Id == request.Id.Value)
                        ?? throw new NotFoundException($"Title with ID {request.Id.Value} was not found when updating.");
                    existingTitle.Update(request.Value, request.IsPrimary);
                } else
                {
                    header.AddTitle(request.Value, request.IsPrimary);
                }
            }
        }

        private static void SyncPersonalLinks(LibraryHeader header, IReadOnlyCollection<PersonalLinkRequest> requests)
        {
            var existingRequestIds = requests
                .Where(r => r.Id.HasValue)
                .Select(r => r.Id!.Value)
                .ToHashSet();

            var personalLinksToDelete = header.PersonalLinks
                .Where(pl => !existingRequestIds.Contains(pl.Id))
                .ToList();

            foreach (var personalLink in personalLinksToDelete)
            {
                header.RemovePersonalLink(personalLink);
            }

            foreach (var request in requests)
            {
                if (request.Id.HasValue)
                {
                    var existingLink = header.PersonalLinks.FirstOrDefault(pl => pl.Id == request.Id.Value)
                        ?? throw new NotFoundException($"Personal link with ID {request.Id.Value} was not found when updating.");

                    if (existingLink != null)
                    {
                        existingLink.Update(request.DisplayName, request.Url);
                    }
                } else
                {
                    header.AddPersonalLink(request.DisplayName, request.Url);
                }
            }
        }

        private static LibraryHeaderResponse MapDomainToResponse(LibraryHeader account)
        {
            return new LibraryHeaderResponse(
                Id: account.Id,
                Email: account.Email,
                PhoneNumber: account.PhoneNumber,
                DisplayName: account.DisplayName,
                Location: account.Location,
                DateFormat: account.DateFormat,
                PersonalLinks: account.PersonalLinks
                    .Select(pl => new PersonalLinkResponse(pl.Id, pl.DisplayName, pl.Url))
                    .ToList(),
                Titles: account.Titles
                    .Select(t => new TitleResponse(t.Id, t.Value, t.IsPrimary))
                    .ToList(),
                Skills: account.Skills
                    .Select(s => new SkillResponse(s.Id, s.CategoryId, s.Value))
                    .ToList(),
                SkillCategories: account.SkillCategories
                    .Select(sc => new SkillCategoryResponse(sc.Id, sc.Value))
                    .ToList(),
                Summary: account.Summary
            );
        }

        private static LibraryHeader MapRequestToDomain(LibraryHeaderRequest request, int accountId)
        {
            var header = new LibraryHeader(
                accountId: accountId,
                email: request.Email,
                phoneNumber: request.PhoneNumber,
                displayName: request.DisplayName,
                location: request.Location,
                dateFormat: request.DateFormat,
                summary: request.Summary);

            SyncTitles(header, request.Titles);
            SyncPersonalLinks(header, request.PersonalLinks);
            SyncSkillCategories(header, request.SkillCategories);
            SyncSkills(header, request.Skills);

            return header;
        }

    }
}
