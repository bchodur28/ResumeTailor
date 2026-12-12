namespace ResumeTailor.Application.Pdf.Interfaces;

public interface IPdfTextExtractor
{
    string ExtractText(Stream stream);
}
