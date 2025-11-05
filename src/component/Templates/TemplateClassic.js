import { useResume } from "../../context/ResumeContext";

export default function TemplateClassic() {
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
      fontFamily: "Georgia, serif",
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
    expRole: { fontWeight: "600", fontSize: "16px" },
    expCompany: { fontSize: "15px", color: "#444" },
    expDates: { fontSize: "13px", color: "#777", marginBottom: "6px" },
    bullet: { marginLeft: "20px", fontSize: "14px" },
    eduDegree: { fontWeight: "600", fontSize: "15px" },
    eduInst: { fontSize: "14px", color: "#444" },
    eduYear: { fontSize: "13px", color: "#777" }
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

      {/* Experience */}
      {resume.experience.length > 0 && (
        <>
          <div style={s.sectionTitle}>Experience</div>
          {resume.experience.map((exp, i) => (
            <div key={i} style={{ marginTop: "12px" }}>
              <div style={s.expRole}>{exp.role}</div>
              <div style={s.expCompany}>{exp.company}</div>
              <div style={s.expDates}>
                {exp.startDate} – {exp.endDate}
              </div>
              {exp.bullets?.map((b, j) => (
                <div style={s.bullet} key={j}>• {b}</div>
              ))}
            </div>
          ))}
        </>
      )}

      {/* Education */}
      {resume.education.length > 0 && (
        <>
          <div style={s.sectionTitle}>Education</div>
          {resume.education.map((edu, i) => (
            <div key={i} style={{ marginTop: "10px" }}>
              <div style={s.eduDegree}>{edu.degree}</div>
              <div style={s.eduInst}>{edu.institution}</div>
              <div style={s.eduYear}>{edu.year}</div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
