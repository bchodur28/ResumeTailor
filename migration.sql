IF OBJECT_ID(N'[__EFMigrationsHistory]') IS NULL
BEGIN
    CREATE TABLE [__EFMigrationsHistory] (
        [MigrationId] nvarchar(150) NOT NULL,
        [ProductVersion] nvarchar(32) NOT NULL,
        CONSTRAINT [PK___EFMigrationsHistory] PRIMARY KEY ([MigrationId])
    );
END;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [Account] (
        [Id] int NOT NULL IDENTITY,
        [Auth0UserId] nvarchar(100) NOT NULL,
        [Email] nvarchar(200) NOT NULL,
        [DisplayName] nvarchar(100) NOT NULL,
        [PhoneNumber] nvarchar(20) NOT NULL,
        [Location] nvarchar(100) NOT NULL,
        [Summary] nvarchar(max) NULL,
        [DateFormat] nvarchar(30) NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_Account] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [SiteExtractionDefinition] (
        [Id] int NOT NULL IDENTITY,
        [SiteName] nvarchar(100) NOT NULL,
        [Hostname] nvarchar(450) NOT NULL,
        [PathPattern] nvarchar(450) NOT NULL,
        [Version] int NOT NULL,
        [IsEnabled] bit NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_SiteExtractionDefinition] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [LibraryEducation] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [Type] int NOT NULL,
        [InstitutionName] nvarchar(200) NOT NULL,
        [Qualification] nvarchar(200) NOT NULL,
        [FieldOfStudy] nvarchar(200) NULL,
        [Gpa] decimal(4,3) NULL,
        [Location] nvarchar(max) NULL,
        [Started] date NULL,
        [Ended] date NULL,
        [UseForResume] bit NOT NULL,
        [ArchiveDate] datetime2 NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_LibraryEducation] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_LibraryEducation_Account_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [Account] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [LibraryExperience] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [Type] int NOT NULL,
        [Title] nvarchar(200) NOT NULL,
        [Organization] nvarchar(max) NULL,
        [Location] nvarchar(max) NULL,
        [Started] date NULL,
        [Ended] date NULL,
        [LetAiChooseSummary] bit NOT NULL,
        [Link] nvarchar(max) NULL,
        [TechStack] nvarchar(max) NULL,
        [LetAiChooseBullets] bit NOT NULL,
        [MaxBulletsToChoose] int NULL,
        [ArchiveDate] datetime2 NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_LibraryExperience] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_LibraryExperience_Account_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [Account] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [PersonalLink] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [DisplayName] nvarchar(200) NOT NULL,
        [Url] nvarchar(max) NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_PersonalLink] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_PersonalLink_Account_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [Account] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [Resume] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [Name] nvarchar(max) NOT NULL,
        [AiScore] int NULL,
        [AiScoreStaleness] int NOT NULL,
        [ResumeSummaryVersion] nvarchar(max) NULL,
        [AiSummaryVersion] nvarchar(max) NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_Resume] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Resume_Account_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [Account] ([Id]) ON DELETE NO ACTION
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [Skill] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [Value] nvarchar(200) NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_Skill] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Skill_Account_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [Account] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [Title] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [Value] nvarchar(200) NOT NULL,
        [IsPrimary] bit NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_Title] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Title_Account_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [Account] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [FieldExtractionDefinition] (
        [Id] int NOT NULL IDENTITY,
        [SiteExtractionDefinitionId] int NOT NULL,
        [FieldName] nvarchar(50) NOT NULL,
        [DisplayLabel] nvarchar(200) NOT NULL,
        [ExtractionType] nvarchar(50) NOT NULL,
        [AttributeName] nvarchar(200) NULL,
        [IsRequired] bit NOT NULL,
        [SortOrder] int NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_FieldExtractionDefinition] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_FieldExtractionDefinition_SiteExtractionDefinition_SiteExtractionDefinitionId] FOREIGN KEY ([SiteExtractionDefinitionId]) REFERENCES [SiteExtractionDefinition] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [LibraryBullet] (
        [Id] int NOT NULL IDENTITY,
        [ExperienceId] int NOT NULL,
        [Value] nvarchar(500) NOT NULL,
        [AiRewrite] nvarchar(500) NULL,
        [AiOpinion] nvarchar(1000) NULL,
        [AiScore] int NULL,
        [DeletedDate] datetime2 NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_LibraryBullet] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_LibraryBullet_LibraryExperience_ExperienceId] FOREIGN KEY ([ExperienceId]) REFERENCES [LibraryExperience] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [LibrarySummary] (
        [Id] int NOT NULL IDENTITY,
        [ExperienceId] int NOT NULL,
        [IsPrimary] bit NOT NULL,
        [Value] nvarchar(500) NOT NULL,
        [AiRewrite] nvarchar(max) NULL,
        [AiOpinion] nvarchar(max) NULL,
        [AiScore] int NULL,
        [DeletedDate] datetime2 NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_LibrarySummary] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_LibrarySummary_LibraryExperience_ExperienceId] FOREIGN KEY ([ExperienceId]) REFERENCES [LibraryExperience] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeAiAnalysis] (
        [Id] int NOT NULL IDENTITY,
        [ResumeId] int NOT NULL,
        [Summary] nvarchar(2000) NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeAiAnalysis] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeAiAnalysis_Resume_ResumeId] FOREIGN KEY ([ResumeId]) REFERENCES [Resume] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeAiMetaData] (
        [Id] int NOT NULL IDENTITY,
        [ResumeId] int NOT NULL,
        [Model] nvarchar(max) NOT NULL,
        [InputTokens] int NOT NULL,
        [OutputTokens] int NOT NULL,
        [TotalTokens] int NOT NULL,
        [Cost] decimal(18,8) NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeAiMetaData] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeAiMetaData_Resume_ResumeId] FOREIGN KEY ([ResumeId]) REFERENCES [Resume] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeAppearance] (
        [Id] int NOT NULL IDENTITY,
        [ResumeId] int NOT NULL,
        [TitleFontSize] int NOT NULL,
        [SectionHeaderFontSize] int NOT NULL,
        [MainBodyFontSize] int NOT NULL,
        [FontFamily] nvarchar(200) NOT NULL,
        [FontColor] nvarchar(10) NOT NULL,
        [TopHeaderAlignment] nvarchar(20) NOT NULL,
        [HideCertificationIssuer] bit NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeAppearance] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeAppearance_Resume_ResumeId] FOREIGN KEY ([ResumeId]) REFERENCES [Resume] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeApplicationTracking] (
        [Id] int NOT NULL IDENTITY,
        [ResumeId] int NOT NULL,
        [Status] int NOT NULL,
        [Applied] date NULL,
        [Interviewed] date NULL,
        [OfferReceived] date NULL,
        [OfferAccepted] date NULL,
        [Rejected] date NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeApplicationTracking] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeApplicationTracking_Resume_ResumeId] FOREIGN KEY ([ResumeId]) REFERENCES [Resume] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeEducationSelection] (
        [Id] int NOT NULL IDENTITY,
        [ResumeId] int NOT NULL,
        [LibraryEducationId] int NOT NULL,
        [SortOrder] int NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeEducationSelection] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeEducationSelection_LibraryEducation_LibraryEducationId] FOREIGN KEY ([LibraryEducationId]) REFERENCES [LibraryEducation] ([Id]) ON DELETE NO ACTION,
        CONSTRAINT [FK_ResumeEducationSelection_Resume_ResumeId] FOREIGN KEY ([ResumeId]) REFERENCES [Resume] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeExperience] (
        [Id] int NOT NULL IDENTITY,
        [ResumeId] int NOT NULL,
        [LibraryExperienceId] int NOT NULL,
        [SortOrder] int NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeExperience] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeExperience_LibraryExperience_LibraryExperienceId] FOREIGN KEY ([LibraryExperienceId]) REFERENCES [LibraryExperience] ([Id]) ON DELETE NO ACTION,
        CONSTRAINT [FK_ResumeExperience_Resume_ResumeId] FOREIGN KEY ([ResumeId]) REFERENCES [Resume] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeJobPosting] (
        [Id] int NOT NULL IDENTITY,
        [ResumeId] int NOT NULL,
        [CompanyName] nvarchar(200) NULL,
        [JobTitle] nvarchar(200) NULL,
        [Location] nvarchar(200) NULL,
        [WorkStyle] int NULL,
        [SalaryMin] decimal(18,2) NULL,
        [SalaryMax] decimal(18,2) NULL,
        [Salary] decimal(18,2) NULL,
        [SalaryPeriod] int NULL,
        [SalaryCurrency] nvarchar(10) NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeJobPosting] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeJobPosting_Resume_ResumeId] FOREIGN KEY ([ResumeId]) REFERENCES [Resume] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [FieldPattern] (
        [Id] int NOT NULL IDENTITY,
        [FieldExtractionDefinitionId] int NOT NULL,
        [ScopePattern] nvarchar(max) NULL,
        [MatchPattern] nvarchar(100) NOT NULL,
        [Priority] int NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_FieldPattern] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_FieldPattern_FieldExtractionDefinition_FieldExtractionDefinitionId] FOREIGN KEY ([FieldExtractionDefinitionId]) REFERENCES [FieldExtractionDefinition] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeAiInsight] (
        [Id] int NOT NULL IDENTITY,
        [ResumeAiAnalysisId] int NOT NULL,
        [Type] int NOT NULL,
        [Value] nvarchar(1000) NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeAiInsight] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeAiInsight_ResumeAiAnalysis_ResumeAiAnalysisId] FOREIGN KEY ([ResumeAiAnalysisId]) REFERENCES [ResumeAiAnalysis] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeBullet] (
        [Id] int NOT NULL IDENTITY,
        [ResumeExperienceId] int NOT NULL,
        [LibraryBulletId] int NOT NULL,
        [Alternative] nvarchar(max) NULL,
        [Reasoning] nvarchar(max) NULL,
        [SortOrder] int NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeBullet] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeBullet_LibraryBullet_LibraryBulletId] FOREIGN KEY ([LibraryBulletId]) REFERENCES [LibraryBullet] ([Id]) ON DELETE NO ACTION,
        CONSTRAINT [FK_ResumeBullet_ResumeExperience_ResumeExperienceId] FOREIGN KEY ([ResumeExperienceId]) REFERENCES [ResumeExperience] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE TABLE [ResumeSummary] (
        [Id] int NOT NULL IDENTITY,
        [ResumeExperienceId] int NOT NULL,
        [LibrarySummaryId] int NOT NULL,
        [WasManuallyChanged] bit NOT NULL,
        [SortOrder] int NOT NULL,
        [Reasoning] nvarchar(1000) NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeSummary] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_ResumeSummary_LibrarySummary_LibrarySummaryId] FOREIGN KEY ([LibrarySummaryId]) REFERENCES [LibrarySummary] ([Id]) ON DELETE NO ACTION,
        CONSTRAINT [FK_ResumeSummary_ResumeExperience_ResumeExperienceId] FOREIGN KEY ([ResumeExperienceId]) REFERENCES [ResumeExperience] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_FieldExtractionDefinition_SiteExtractionDefinitionId] ON [FieldExtractionDefinition] ([SiteExtractionDefinitionId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_FieldPattern_FieldExtractionDefinitionId_MatchPattern] ON [FieldPattern] ([FieldExtractionDefinitionId], [MatchPattern]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_FieldPattern_FieldExtractionDefinitionId_Priority] ON [FieldPattern] ([FieldExtractionDefinitionId], [Priority]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_LibraryBullet_ExperienceId] ON [LibraryBullet] ([ExperienceId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_LibraryEducation_AccountId] ON [LibraryEducation] ([AccountId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_LibraryExperience_AccountId] ON [LibraryExperience] ([AccountId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    EXEC(N'CREATE UNIQUE INDEX [IX_LibrarySummary_ExperienceId] ON [LibrarySummary] ([ExperienceId]) WHERE [IsPrimary] = 1');
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_PersonalLink_AccountId] ON [PersonalLink] ([AccountId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_Resume_AccountId] ON [Resume] ([AccountId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ResumeAiAnalysis_ResumeId] ON [ResumeAiAnalysis] ([ResumeId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_ResumeAiInsight_ResumeAiAnalysisId] ON [ResumeAiInsight] ([ResumeAiAnalysisId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ResumeAiMetaData_ResumeId] ON [ResumeAiMetaData] ([ResumeId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ResumeAppearance_ResumeId] ON [ResumeAppearance] ([ResumeId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ResumeApplicationTracking_ResumeId] ON [ResumeApplicationTracking] ([ResumeId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_ResumeBullet_LibraryBulletId] ON [ResumeBullet] ([LibraryBulletId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_ResumeBullet_ResumeExperienceId] ON [ResumeBullet] ([ResumeExperienceId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_ResumeEducationSelection_LibraryEducationId] ON [ResumeEducationSelection] ([LibraryEducationId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_ResumeEducationSelection_ResumeId] ON [ResumeEducationSelection] ([ResumeId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_ResumeExperience_LibraryExperienceId] ON [ResumeExperience] ([LibraryExperienceId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_ResumeExperience_ResumeId] ON [ResumeExperience] ([ResumeId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ResumeJobPosting_ResumeId] ON [ResumeJobPosting] ([ResumeId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_ResumeSummary_LibrarySummaryId] ON [ResumeSummary] ([LibrarySummaryId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ResumeSummary_ResumeExperienceId] ON [ResumeSummary] ([ResumeExperienceId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE UNIQUE INDEX [IX_SiteExtractionDefinition_Hostname_PathPattern_Version] ON [SiteExtractionDefinition] ([Hostname], [PathPattern], [Version]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_Skill_AccountId] ON [Skill] ([AccountId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    CREATE INDEX [IX_Title_AccountId] ON [Title] ([AccountId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261118174901_InitialSqlServer'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261118174901_InitialSqlServer', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120023230_AddTablesForCreditsAndTransactions'
)
BEGIN
    ALTER TABLE [Account] ADD [Plan] int NOT NULL DEFAULT 0;
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120023230_AddTablesForCreditsAndTransactions'
)
BEGIN
    ALTER TABLE [Account] ADD [Role] int NOT NULL DEFAULT 0;
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120023230_AddTablesForCreditsAndTransactions'
)
BEGIN
    CREATE TABLE [CreditWallet] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [Balance] int NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_CreditWallet] PRIMARY KEY ([Id]),
        CONSTRAINT [AK_CreditWallet_AccountId] UNIQUE ([AccountId]),
        CONSTRAINT [CK_CreditWallet_Balance] CHECK ([Balance] >= 0),
        CONSTRAINT [FK_CreditWallet_Account_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [Account] ([Id]) ON DELETE NO ACTION
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120023230_AddTablesForCreditsAndTransactions'
)
BEGIN
    CREATE TABLE [CreditTransaction] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [Amount] int NOT NULL,
        [Type] int NOT NULL,
        [ResumeId] int NULL,
        [ReferenceId] nvarchar(200) NULL,
        [CreatedDate] datetime2 NOT NULL,
        CONSTRAINT [PK_CreditTransaction] PRIMARY KEY ([Id]),
        CONSTRAINT [CK_CreditTransaction_Amount] CHECK ([Amount] <> 0),
        CONSTRAINT [FK_CreditTransaction_CreditWallet_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [CreditWallet] ([AccountId]) ON DELETE NO ACTION
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120023230_AddTablesForCreditsAndTransactions'
)
BEGIN
    CREATE INDEX [IX_CreditTransaction_AccountId_CreatedDate] ON [CreditTransaction] ([AccountId], [CreatedDate]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120023230_AddTablesForCreditsAndTransactions'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261120023230_AddTablesForCreditsAndTransactions', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120154832_AddCreditWalletRowVersion'
)
BEGIN
    ALTER TABLE [CreditWallet] ADD [RowVersion] rowversion NOT NULL;
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120154832_AddCreditWalletRowVersion'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261120154832_AddCreditWalletRowVersion', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120175506_AddCreditReservations'
)
BEGIN
    ALTER TABLE [CreditWallet] ADD [ReservedCredits] int NOT NULL DEFAULT 0;
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120175506_AddCreditReservations'
)
BEGIN
    CREATE TABLE [CreditReservation] (
        [Id] int NOT NULL IDENTITY,
        [WalletId] int NOT NULL,
        [RequestId] uniqueidentifier NOT NULL,
        [LeaseExpiresAt] datetime2 NOT NULL,
        [Amount] int NOT NULL,
        [Status] nvarchar(20) NOT NULL,
        [ResumeId] int NULL,
        [CompletedAt] datetime2 NULL,
        [ReleasedAt] datetime2 NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_CreditReservation] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120175506_AddCreditReservations'
)
BEGIN
    CREATE UNIQUE INDEX [IX_CreditReservation_RequestId] ON [CreditReservation] ([RequestId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120175506_AddCreditReservations'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261120175506_AddCreditReservations', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120231620_SyncCreditModel'
)
BEGIN
    CREATE TABLE [ResumeGenerationOperation] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [ReservationId] int NOT NULL,
        [RequestId] uniqueidentifier NOT NULL,
        [RequestHash] nvarchar(64) NOT NULL,
        [Status] nvarchar(30) NOT NULL,
        [LeaseToken] uniqueidentifier NOT NULL,
        [LeaseExpiresAt] datetime2 NOT NULL,
        [AiResultJson] nvarchar(max) NULL,
        [ResumeId] int NULL,
        [RowVersion] rowversion NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_ResumeGenerationOperation] PRIMARY KEY ([Id])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120231620_SyncCreditModel'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ResumeGenerationOperation_AccountId_RequestId] ON [ResumeGenerationOperation] ([AccountId], [RequestId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120231620_SyncCreditModel'
)
BEGIN
    CREATE UNIQUE INDEX [IX_ResumeGenerationOperation_ReservationId] ON [ResumeGenerationOperation] ([ReservationId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120231620_SyncCreditModel'
)
BEGIN
    CREATE INDEX [IX_ResumeGenerationOperation_Status_LeaseExpiresAt] ON [ResumeGenerationOperation] ([Status], [LeaseExpiresAt]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261120231620_SyncCreditModel'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261120231620_SyncCreditModel', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261123163642_AddUseAiAlternativeToResumeBulletTable'
)
BEGIN
    ALTER TABLE [ResumeBullet] ADD [UseAiAlternative] bit NOT NULL DEFAULT CAST(0 AS bit);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261123163642_AddUseAiAlternativeToResumeBulletTable'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261123163642_AddUseAiAlternativeToResumeBulletTable', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261203171616_AddShowMainSummaryToResumeAppearance'
)
BEGIN
    ALTER TABLE [ResumeAppearance] ADD [ShowMainSummary] bit NOT NULL DEFAULT CAST(0 AS bit);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261203171616_AddShowMainSummaryToResumeAppearance'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261203171616_AddShowMainSummaryToResumeAppearance', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261205161148_AddSectionOrderToResumeAppearance'
)
BEGIN
    ALTER TABLE [ResumeAppearance] ADD [SectionOrder] nvarchar(max) NOT NULL DEFAULT N'[1,2,3,4,5]';
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261205161148_AddSectionOrderToResumeAppearance'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261205161148_AddSectionOrderToResumeAppearance', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206163927_AddSkillsAndSkillCategories'
)
BEGIN
    ALTER TABLE [Skill] ADD [CategoryId] int NULL;
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206163927_AddSkillsAndSkillCategories'
)
BEGIN
    CREATE TABLE [SkillCategory] (
        [Id] int NOT NULL IDENTITY,
        [AccountId] int NOT NULL,
        [Value] nvarchar(100) NOT NULL,
        [CreatedDate] datetime2 NOT NULL,
        [UpdatedDate] datetime2 NULL,
        CONSTRAINT [PK_SkillCategory] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_SkillCategory_Account_AccountId] FOREIGN KEY ([AccountId]) REFERENCES [Account] ([Id]) ON DELETE CASCADE
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206163927_AddSkillsAndSkillCategories'
)
BEGIN
    CREATE INDEX [IX_Skill_CategoryId] ON [Skill] ([CategoryId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206163927_AddSkillsAndSkillCategories'
)
BEGIN
    CREATE UNIQUE INDEX [IX_SkillCategory_AccountId_Value] ON [SkillCategory] ([AccountId], [Value]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206163927_AddSkillsAndSkillCategories'
)
BEGIN
    ALTER TABLE [Skill] ADD CONSTRAINT [FK_Skill_SkillCategory_CategoryId] FOREIGN KEY ([CategoryId]) REFERENCES [SkillCategory] ([Id]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206163927_AddSkillsAndSkillCategories'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261206163927_AddSkillsAndSkillCategories', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206190617_AddHideSkillsAndUseSkillCategoriesToResumeAppearanceTable'
)
BEGIN
    ALTER TABLE [ResumeAppearance] ADD [HideSkills] bit NOT NULL DEFAULT CAST(0 AS bit);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206190617_AddHideSkillsAndUseSkillCategoriesToResumeAppearanceTable'
)
BEGIN
    ALTER TABLE [ResumeAppearance] ADD [UseSkillCategories] bit NOT NULL DEFAULT CAST(0 AS bit);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261206190617_AddHideSkillsAndUseSkillCategoriesToResumeAppearanceTable'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261206190617_AddHideSkillsAndUseSkillCategoriesToResumeAppearanceTable', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261207045647_ChangePhoneNumberToOptionalInAccount'
)
BEGIN
    DECLARE @var nvarchar(max);
    SELECT @var = QUOTENAME([d].[name])
    FROM [sys].[default_constraints] [d]
    INNER JOIN [sys].[columns] [c] ON [d].[parent_column_id] = [c].[column_id] AND [d].[parent_object_id] = [c].[object_id]
    WHERE ([d].[parent_object_id] = OBJECT_ID(N'[Account]') AND [c].[name] = N'PhoneNumber');
    IF @var IS NOT NULL EXEC(N'ALTER TABLE [Account] DROP CONSTRAINT ' + @var + ';');
    ALTER TABLE [Account] ALTER COLUMN [PhoneNumber] nvarchar(20) NULL;
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261207045647_ChangePhoneNumberToOptionalInAccount'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261207045647_ChangePhoneNumberToOptionalInAccount', N'10.0.11');
END;

COMMIT;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261207221502_AddUniqueWalletRequestIndexToCreditReservation'
)
BEGIN
    CREATE UNIQUE INDEX [IX_CreditReservation_WalletId_RequestId] ON [CreditReservation] ([WalletId], [RequestId]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20261207221502_AddUniqueWalletRequestIndexToCreditReservation'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20261207221502_AddUniqueWalletRequestIndexToCreditReservation', N'10.0.11');
END;

COMMIT;
GO

