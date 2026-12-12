using ResumeTailor.Application.Pdf.Interfaces;
using UglyToad.PdfPig;
using UglyToad.PdfPig.DocumentLayoutAnalysis.TextExtractor;

namespace ResumeTailor.Infrastructure.Pdf;

public class PdfTextExtractor : IPdfTextExtractor
{
    public string ExtractText(Stream stream)
    {
        ArgumentNullException.ThrowIfNull(stream);

        using var document = PdfDocument.Open(stream);

        return string.Join("\n\n",document.GetPages().Select(page => ContentOrderTextExtractor.GetText(page)));
    }
}
