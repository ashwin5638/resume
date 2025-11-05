import PersonalInfoForm from '../component/form/PersonalInfoForm'
import EducationForm from '../component/form/EducationForm'
import ExperienceForm from '../component/form/ExperienceForm';
import SkillsForm from "../component/form/SkillsForm";

export default function ResumeFormPage() {

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      padding: "30px",
      maxWidth: "900px",
      margin: "0 auto"
    },
    previewButton: {
      marginTop: "20px",
      padding: "12px 18px",
      background: "#111",
      color: "#fff",
      borderRadius: "8px",
      textDecoration: "none",
      textAlign: "center",
      width: "fit-content"
    }
  };

  return (
    <div style={styles.container}>
      <PersonalInfoForm />
      <EducationForm />
      <ExperienceForm />
      <SkillsForm />

      <a href="/preview" style={styles.previewButton}>
        Preview Resume →
      </a>
    </div>
  );
}
