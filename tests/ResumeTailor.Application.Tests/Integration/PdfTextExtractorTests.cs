

using ResumeTailor.Infrastructure.Pdf;

namespace ResumeTailor.Tests.Integration;

public class PdfTextExtractorTests
{
    private readonly PdfTextExtractor _extractor = new();

    [Fact]
    public void ExtractText_ValidPdf_ShouldReturnResumeContent()
    {
        // Arrange
        var path = Path.Combine(
            AppContext.BaseDirectory,
            "TestData",
            "SampleResume.pdf");

        using var stream = File.OpenRead(path);

        // Act
        var result = _extractor.ExtractText(stream);

        // Assert
        Assert.False(string.IsNullOrWhiteSpace(result));
        Assert.Contains("Software Engineer", result);
        Assert.Contains("Cornerstone", result);
    }

    [Fact]
    public void ExtractText_NullStream_ShouldThrowArgumentNullException()
    {
        // Act & Assert
        Assert.Throws<ArgumentNullException>(
            () => _extractor.ExtractText(null!));
    }
}
