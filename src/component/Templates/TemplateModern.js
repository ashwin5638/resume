import { useResume } from "../../context/ResumeContext";

export default function TemplateModern() {
  const { resume } = useResume();

  const s = {
    container: {
      width: "100%",
      maxWidth: "800px",
      margin: "20px auto",
      padding: "40px",
      background: "#ffffff",
      border: "1px solid #e5e5e5",
      borderRadius: "12px",
      fontFamily: "Inter, Arial, sans-serif",
      color: "#111",
      lineHeight: 1.6
    },
    header: {
      borderBottom: "3px solid #111",
      paddingBottom: "14px",
      marginBottom: "22px"
    },
    name: {
      fontSize: "32px",
      fontWeight: "700",
      marginBottom: "2px"
    },
    title: {
      fontSize: "16px",
      fontWeight: "500",
      color: "#333"
    },
    contactRow: {
      marginTop: "8px",
      fontSize: "14px",
      color: "#555"
    },
    sectionTitle: {
      marginTop: "28px",
      fontWeight: "700",
      letterSpacing: "0.5px",
      fontSize: "15px",
      textTransform: "uppercase"
    },
    divider: {
      width: "40px",
      height: "3px",
      background: "#111",
      margin: "6px 0 12px"
    },
    skillWrap: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px"
    },
    skill: {
      padding: "6px 12px",
      background: "#111",
      color: "#fff",
      borderRadius: "20px",
      fontSize: "13px",
      fontWeight: "500"
    },
    expItem: { marginBottom: "18px" },
    expHeader: {
      display: "flex",
      justifyContent: "space-between",
      fontWeight: "600",
      fontSize: "15px"
    },
    expSub: {
      fontSize: "14px",
      color: "#444",
      marginBottom: "4px"
    },
    bullet: {
      marginLeft: "18px",
      fontSize: "14px"
    },
    eduItem: { marginBottom: "12px" }
  };

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.name}>{resume.personal.name}</div>
        <div style={s.title}>{resume.personal.title}</div>
        <div style={s.contactRow}>
          {resume.personal.email} • {resume.personal.phone} • {resume.personal.location}
        </div>
      </div>

      {/* Summary */}
      {resume.personal.summary && (
        <p>{resume.personal.summary}</p>
      )}

      {/* Skills */}
      {resume.skills.length > 0 && (
        <>
          <div style={s.sectionTitle}>Skills</div>
          <div style={s.divider}></div>
          <div style={s.skillWrap}>
            {resume.skills.map((sk, i) => (
              <div key={i} style={s.skill}>{sk}</div>
            ))}
          </div>
        </>
      )}

      {/* Experience */}
      {resume.experience.length > 0 && (
        <>
          <div style={s.sectionTitle}>Experience</div>
          <div style={s.divider}></div>
          {resume.experience.map((exp, i) => (
            <div key={i} style={s.expItem}>
              <div style={s.expHeader}>
                <span>{exp.role}</span>
                <span>{exp.startDate} – {exp.endDate}</span>
              </div>
              <div style={s.expSub}>{exp.company}</div>

              {exp.bullets?.map((b, j) => (
                <div key={j} style={s.bullet}>• {b}</div>
              ))}
            </div>
          ))}
        </>
      )}

      {/* Education */}
      {resume.education.length > 0 && (
        <>
          <div style={s.sectionTitle}>Education</div>
          <div style={s.divider}></div>
          {resume.education.map((edu, i) => (
            <div key={i} style={s.eduItem}>
              <strong>{edu.degree}</strong> — {edu.institution}
              <div style={{ fontSize: "14px", color: "#555" }}>{edu.year}</div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
