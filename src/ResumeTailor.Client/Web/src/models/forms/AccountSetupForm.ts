import type { DateFormatValue } from "../common/DateFormat";

export type AccountSetupForm = {
  email: string;
  phoneNumber: string | null;
  displayName: string;
  location: string;
  dateFormat: DateFormatValue;
  summary: string;

  primaryWebsiteDisplay: string;
  primaryWebsiteUrl: string;

  primaryTitle: string;

  additionalTitles: {
    id: string | null;
    value: string;
  }[];

  additionalWebsites: {
    display: string;
    url: string;
  }[];
};
