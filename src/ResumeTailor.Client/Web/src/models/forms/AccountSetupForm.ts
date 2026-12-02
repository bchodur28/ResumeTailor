import type { DateFormatValue } from "../common/DateFormat";

export type AccountSetupForm = {
  email: string;
  phoneNumber: string;
  displayName: string;
  location: string;
  dateFormat: DateFormatValue;
  summary: string;

  primaryWebsiteDisplay: string;
  primaryWebsiteUrl: string;

  primaryTitle: string;

  additionalTitles: {
    value: string;
  }[];

  additionalWebsites: {
    display: string;
    url: string;
  }[];
};
