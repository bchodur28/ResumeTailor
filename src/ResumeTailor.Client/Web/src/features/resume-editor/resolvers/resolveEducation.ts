import type { LibraryEducationResponse } from "../../../api/contracts/education/LibraryEducationResponse";
import type { ResolvedEducation } from "../../../models/education/ResolvedEducation";

const resolveLibraryEducation = (
  education: LibraryEducationResponse,
): ResolvedEducation => {
  return {
    resumeEducationId: null,
    libraryEducationId: education.id,
    type: education.type,
    institutionName: education.institutionName,
    qualification: education.qualification,
    fieldOfStudy: education.fieldOfStudy,
    gpa: education.gpa,
    location: education.location,
    started: education.started,
    ended: education.ended,
    sortOrder: 0,
    useInResume: false,
  };
};

export const resolveEducation = (
  availableEducation: LibraryEducationResponse[],
): Map<number, ResolvedEducation> => {
  return new Map(
    availableEducation.map((education) => [
      education.id,
      resolveLibraryEducation(education),
    ]),
  );
};
