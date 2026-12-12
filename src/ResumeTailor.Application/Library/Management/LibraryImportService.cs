using ResumeTailor.Application.Library.Generation.Import.Models;
using ResumeTailor.Application.Library.Generation.Interfaces;
using ResumeTailor.Application.Library.Management.Interfaces;
using ResumeTailor.Application.Pdf.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace ResumeTailor.Application.Library.Management
{
    public sealed class LibraryImportService(
        IPdfTextExtractor pdfTextExtractor,
        ILibraryGeneratorService libraryGeneratorService
    )
        : ILibraryImportService
    {
        private const int MaxResumeTextLength = 50_000;

        public async Task ImportResumeAsync(
            string auth0UserId,
            Guid requestId,
            Stream stream,
            CancellationToken cancellationToken = default)
        {
            ArgumentNullException.ThrowIfNull(stream);

            cancellationToken.ThrowIfCancellationRequested();

            var resumeText = pdfTextExtractor.ExtractText(stream);

            if (string.IsNullOrWhiteSpace(resumeText))
            {
                throw new InvalidDataException("No readable text was found in the PDF.");
            }

            if (resumeText.Length > MaxResumeTextLength)
            {
                throw new InvalidDataException("The resume exceeds the maximum supported text length.");
            }

            await libraryGeneratorService.ImportResumeAsync(auth0UserId, requestId, resumeText, cancellationToken);
        }
    }
}
