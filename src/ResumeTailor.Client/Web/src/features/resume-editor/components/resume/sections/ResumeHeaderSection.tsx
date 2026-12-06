import { JustifyLeft, Justify, JustifyRight } from "react-bootstrap-icons";

import { useResumeAppearanceActions } from "@/features/resume-editor/hooks/actions/useResumeAppearanceActions";
import type { ResolvedResume } from "@/models/resumes/ResolvedResume";
import type { ResumeAppearanceResponse } from "@/api/contracts/resumes/ResumeAppearanceResponse";

import EditableInnerSection from "../parts/EditableInnerSection";

type ResumeHeaderSectionProps = {
  header: Pick<
    ResolvedResume,
    | "personName"
    | "profession"
    | "location"
    | "email"
    | "phoneNumber"
    | "personalLinks"
  >;
  appearance: ResumeAppearanceResponse;
};

const justificationMapping = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
} as const;

const ResumeHeaderSection = ({
  header,
  appearance,
}: ResumeHeaderSectionProps) => {
  const { changeTopHeaderAlignment } = useResumeAppearanceActions();

  const justification =
    justificationMapping[
      appearance.topHeaderAlignment as keyof typeof justificationMapping
    ] ?? "justify-center";

  const separateLinks = header.personalLinks.length > 2;
  const hasContactInformation = !!(header.email || header.phoneNumber);

  const listClassName = `flex flex-wrap ${justification}
    list-none p-0 m-0 gap-x-[12px] gap-y-[4px] w-full`;

  const contactItems = (
    <>
      {header.email && <li>{header.email}</li>}
      {header.phoneNumber && <li>{header.phoneNumber}</li>}
    </>
  );

  const linkItems = header.personalLinks.map((link, index) => (
    <li key={index} className="min-w-0 wrap-anywhere">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => event.stopPropagation()}
        className="cursor-pointer"
      >
        {link.displayName}
      </a>
    </li>
  ));

  return (
    <EditableInnerSection
      editorId="top-header"
      topPtSpacing={0}
      actions={[
        {
          label: "Align Left",
          icon: () => <JustifyLeft size={20} />,
          onClick: () => changeTopHeaderAlignment("left"),
        },
        {
          label: "Align Center",
          icon: () => <Justify size={20} />,
          onClick: () => changeTopHeaderAlignment("center"),
        },
        {
          label: "Align Right",
          icon: () => <JustifyRight size={20} />,
          onClick: () => changeTopHeaderAlignment("right"),
        },
      ]}
    >
      <div
        className="flex flex-col"
        style={{
          alignItems: "var(--resume-top-header-alignment)",
        }}
      >
        <h1
          style={{
            fontSize: "var(--resume-title-font-size)",
            fontWeight: 600,
          }}
        >
          {header.personName}
        </h1>

        <p
          style={{
            color: "var(--resume-primary-color)",
            fontSize: "14pt",
          }}
        >
          {header.profession}
        </p>

        <p>{header.location}</p>

        {separateLinks ? (
          <div className="flex w-full flex-col gap-[4px]">
            {hasContactInformation && (
              <ul className={listClassName}>{contactItems}</ul>
            )}

            <ul className={listClassName}>{linkItems}</ul>
          </div>
        ) : (
          (hasContactInformation || header.personalLinks.length > 0) && (
            <ul className={listClassName}>
              {contactItems}
              {linkItems}
            </ul>
          )
        )}
      </div>
    </EditableInnerSection>
  );
};

export default ResumeHeaderSection;
