import { formatDate } from "@/models/common/DateFormat";
import { useResumeEditorData } from "../../contexts/ResumeEditorDataContext";

export const useResumeEditorDateFormat = () => {
  const { dateFormat } = useResumeEditorData();

  return {
    dateFormat,
    formatDate: (date: string | null | undefined) =>
      formatDate(date, dateFormat),
  };
};
