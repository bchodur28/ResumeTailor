using ResumeTailor.Application.Common.Models;
using ResumeTailor.Domain.Library;

namespace ResumeTailor.Application.Library.Generation;

internal static class LibraryAiMetaDataMapper
{
    public static LibraryAiMetaData Create(AiMetaData aiMetaData)
    {
        return new LibraryAiMetaData(
            model: aiMetaData.Model,
            inputTokens: aiMetaData.InputTokens,
            outputTokens: aiMetaData.OutputTokens,
            totalTokens: aiMetaData.TotalTokens,
            cost: aiMetaData.Cost);
    }
}
