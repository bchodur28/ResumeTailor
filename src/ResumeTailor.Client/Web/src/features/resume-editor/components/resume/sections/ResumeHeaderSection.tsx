import { JustifyLeft, Justify, JustifyRight } from "react-bootstrap-icons";
import styles from "../Resume.module.css";
import { useResumeAppearanceActions } from "@/features/resume-editor/hooks/actions/useResumeAppearanceActions";
import type { ResolvedResume } from "@/models/resumes/ResolvedResume";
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
};

const ResumeHeaderSection = ({ header }: ResumeHeaderSectionProps) => {
  const { changeTopHeaderAlignment } = useResumeAppearanceActions();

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
      <div className={styles.topHeader}>
        <h1>{header.personName}</h1>
        <p className={styles.personProfession}>{header.profession}</p>
        <p style={{ fontSize: "11pt" }}>{header.location}</p>
        <ul className={`${styles.contactList}`}>
          <li>{header.email}</li>
          <li>{header.phoneNumber}</li>
          {header.personalLinks.map((link, index) => (
            <li key={index}>
              <a href={link.url}>{link.displayName}</a>
            </li>
          ))}
        </ul>
      </div>
    </EditableInnerSection>
  );
};

export default ResumeHeaderSection;
