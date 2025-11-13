import { useResume } from "../../context/ResumeContext";

const TemplateClassic = ()  => {
  const { resume } = useResume();

  const s = {
    container: {
      width: "100%",
      maxWidth: "800px",
      margin: "20px auto",
      padding: "40px",
      background: "#fff",
      border: "1px solid #ddd",
      borderRadius: "8px",
      fontFamily: "Georgia, serif", // Using a serif font like your template
      color: "#111",
      lineHeight: 1.5
    },
    headerName: {
      fontSize: "30px",
      fontWeight: "700",
      letterSpacing: "1px",
      textAlign: "center",
      textTransform: "uppercase"
    },
    headerTitle: {
      textAlign: "center",
      fontSize: "16px",
      marginBottom: "10px",
      color: "#444"
    },
    contact: {
      textAlign: "center",
      fontSize: "14px",
      color: "#666",
      marginBottom: "25px"
    },
    sectionTitle: {
      fontSize: "18px",
      marginTop: "22px",
      marginBottom: "6px",
      fontWeight: "700",
      textTransform: "uppercase",
      borderBottom: "1px solid #ccc",
      paddingBottom: "4px"
    },
    skillList: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px",
      marginTop: "8px"
    },
    skill: {
      fontSize: "14px",
      padding: "4px 8px",
      border: "1px solid #aaa",
      borderRadius: "4px"
    },
    // Styles for Project/Experience items
    expRole: { fontWeight: "700", fontSize: "16px" }, // Bolder, like project title
    expCompany: { fontSize: "15px", color: "#444", fontStyle: "italic" }, // Subtitle/company
    expDates: { fontSize: "13px", color: "#777", marginBottom: "6px" },
    bullet: { marginLeft: "20px", fontSize: "14px", margin: "4px 0" }, // Added vertical margin
    
    // Styles for Education/Certificate/Achievement items
    itemTitle: { fontWeight: "600", fontSize: "15px" },
    itemSubtitle: { fontSize: "14px", color: "#444" },
    itemDescription: { fontSize: "14px", color: "#444" },
    itemYear: { fontSize: "13px", color: "#777", marginLeft: "700px" },
    itemSubtitle1: { display: "flex", flexDirection: "row" },
  };

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.headerName}>{resume.personal.name}</div>
      <div style={s.headerTitle}>{resume.personal.title}</div>

      <div style={s.contact}>
        {resume.personal.email} | {resume.personal.phone} | {resume.personal.location}
      </div>

      {resume.personal.summary && (
        <p style={{ textAlign: "center", marginBottom: "25px" }}>
          {resume.personal.summary}
        </p>
      )}

        {/* Education */}
      {resume.education.length > 0 && (
        <>
          <div style={s.sectionTitle}>Education</div>
          {resume.education.map((edu, i) => (
            <div key={i} style={{ marginTop: "10px" }}>
              <div style={s.itemTitle}>{edu.degree}</div>
              <div style={s.itemSubtitle1}>
              <div style={s.itemSubtitle}>{edu.institution}</div>
              <div style={s.itemYear}>{edu.year}</div></div>
            </div>
          ))}
        </>
      )}


      {/* Skills */}
      {resume.skills.length > 0 && (
        <>
          <div style={s.sectionTitle}>Skills</div>
          <div style={s.skillList}>
            {resume.skills.map((skill, i) => (
              <span style={s.skill} key={i}>{skill}</span>
            ))}
          </div>
        </>
      )}

      {/* Experience (Styled as "Projects" from your doc) */}
      {resume.experience.length > 0 && (
        <>
          {/* Title changed to PROJECTS to match doc */}
          <div style={s.sectionTitle}>Projects</div> 
          {resume.experience.map((exp, i) => (
            <div key={i} style={{ marginTop: "12px" }}>
              <div style={s.expRole}>{exp.role}</div> {/* Project Name */}
              <div style={s.expCompany}>{exp.company}</div> {/* Project Subtitle */}
           
              {exp.bullets?.map((b, j) => (
                <div style={s.bullet} key={j}>• {b}</div>
              ))}
            </div>
          ))}
        </>
      )}

    
      {/* --- NEW SECTIONS --- */}

      {/* Certificates */}
      {resume.certificates?.length > 0 && (
        <>
          <div style={s.sectionTitle}>Certificates</div>
          {resume.certificates.map((cert, i) => (
            <div key={i} style={{ marginTop: "10px" }}>
              <div style={s.itemTitle}>{cert.name}</div>
              <div style={s.itemDescription}>{cert.description}</div>
            </div>
          ))}
        </>
      )}

      {/* Achievements */}
      {resume.achievements?.length > 0 && (
        <>
          <div style={s.sectionTitle}>Achievements</div>
          {resume.achievements.map((ach, i) => (
            <div key={i} style={{ marginTop: "10px" }}>
              <div style={s.itemTitle}>{ach.name}</div>
              <div style={s.itemDescription}>{ach.description}</div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}


export default TemplateClassic;