BEGIN TRANSACTION;
ALTER TABLE [ResumeAppearance] ADD [SectionOrder] nvarchar(max) NOT NULL DEFAULT N'[1,2,3,4,5]';

INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
VALUES (N'20261205161148_AddSectionOrderToResumeAppearance', N'10.0.11');

COMMIT;
GO

