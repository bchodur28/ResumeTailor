import { DateFormat, formatDate } from "../models/common/DateFormat";
import { useLibraryHeader } from "./useLibraryHeader";

export const useDateFormat = () => {
  const { data: libraryHeader } = useLibraryHeader();

  const dateFormat = libraryHeader?.dateFormat ?? DateFormat.MMM_YYYY;

  return {
    dateFormat,
    formatDate: (date: string | null | undefined) =>
      formatDate(date, dateFormat),
  };
};
