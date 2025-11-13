import { useResume } from "../../context/ResumeContext";


const ResumePreview = () =>{
    // FIX 1: Destructuring was [resume], must be { resume }
    const { resume } = useResume();


     const styles = {
    container: {
      width: "100%",
      maxWidth: "800px",
      margin: "20px auto",
      padding: "30px",
      background: "#ffffff",
      border: "1px solid #e0e0e0",
      borderRadius: "10px",
      fontFamily: "sans-serif",
      color: "#111"
    },
    name: {
      fontSize: "28px",
      fontWeight: "700",
      textTransform: "uppercase",
      marginBottom: "4px"
    },
    title: {
      fontSize: "16px",
      fontWeight: "500",
      color: "#555",
      marginBottom: "16px"
    },
    section: {
      marginTop: "22px"
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "600",
      borderBottom: "1px solid #ccc",
      paddingBottom: "4px",
      marginBottom: "10px"
    },
    text: { margin: "2px 0" },
    bullet: { marginLeft: "18px", lineHeight: "1.4" },
    skillChip: {
      display: "inline-block",
      background: "#f1f1f1",
      padding: "6px 10px",
      borderRadius: "6px",
      fontSize: "14px",
      marginRight: "6px",
      marginBottom: "6px"
    }
    
  };

   return (
    <div style={styles.container}>
      <div>
        <div style={styles.name}>{resume.personal.name}</div>
        {/* FIX 2: Added missing fields from your template */}
        <div style={styles.title}>{resume.personal.title}</div>
        <div style={styles.text}>{resume.personal.email}</div>
        <div style={styles.text}>{resume.personal.phone}</div>
        <div style={styles.text}>{resume.personal.location}</div>
        
        {/* FIX 3: Changed 'resume.expirence.summary' to 'resume.personal.summary' */}
        {/* FIX 4: Removed quotes around 'resume.personal.summary' to render the variable */}
        {resume.personal.summary && (
            <p style={{marginTop: '12px'}}>{resume.personal.summary}</p>
        )}
       </div>
         {resume.skills.length > 0 && (
            <div style={styles.section}>
                <div style={styles.sectionTitle}>Skills</div>
                <div>
            {resume.skills.map((skill, i) => (
              <span key={i} style={styles.skillChip}>{skill}</span>
            ))}
          </div>
            </div>
         )}
          {/* FIX 5: Changed 'resume.experience' to 'resume.experience' */}
          {resume.experience.length > 0 && (
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Experience</div>
          {resume.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "14px" }}>
              <strong>{exp.role}</strong> — {exp.company}
              <div style={{ fontSize: "14px", color: "#666" }}>
                {exp.startDate} – {exp.endDate}
              </div>
              {exp.bullets?.map((b, j) => (
                <div key={j} style={styles.bullet}>• {b}</div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {resume.education.length > 0 && (
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Education</div>
          {resume.education.map((edu, i) => (
            <div key={i} style={{ marginBottom: "10px" }}>
              <strong>{edu.degree}</strong> — {edu.institution}
              <div style={{ fontSize: "14px", color: "#666"}}>{edu.year}</div>
            </div>
          ))}
        </div>
      )}
    </div>
    
   )


}


 

export default ResumePreview