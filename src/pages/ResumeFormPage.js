// 1. Import 'Link' from react-router-dom
import { Link } from "react-router-dom";
import PersonalInfoForm from '../component/form/PersonalInfoForm';
import EducationForm from '../component/form/EducationForm';
import ExperienceForm from '../component/form/ExperienceForm';
import SkillsForm from "../component/form/SkillsForm";
import ProjectsForm from "../component/form/ProjectsForm";
import CertificatesForm from "../component/form/CertificatesForm";
import AchievementsForm from "../component/form/AchievementsForm";


export default function ResumeFormPage() {

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      padding: "30px",
      maxWidth: "900px",
      // FIX: Centered the form container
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
    },
    headbuilder:{
      // FIX: Centered the title
      textAlign: "center",
      margin: "20px 0"
    }
  };

  return (
    <div>
      <h1 style={styles.headbuilder}>Resume Builder</h1>
      <div style={styles.container}>
        <PersonalInfoForm />
        <EducationForm />
        <SkillsForm />
        <ProjectsForm/>
        <ExperienceForm />
        <CertificatesForm />
        <AchievementsForm />

        <Link to="/preview" style={styles.previewButton}>
          Preview Resume →
        </Link>
      </div>
    </div>
  );
}