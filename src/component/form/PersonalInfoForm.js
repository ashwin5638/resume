import { useResume } from "../../context/ResumeContext";

export default function PersonalInfoForm() {
  const { resume, setResume } = useResume();

  const updateField = (field, value) => {
    setResume({
      ...resume,
      personal: { ...resume.personal, [field]: value }
    });
  };

  // Inline CSS Styles
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      padding: "20px",
      background: "#ffffff",
      borderRadius: "10px",
      border: "1px solid #e0e0e0",
      width: "100%",
      maxWidth: "600px",
      marginLeft: "100px",
    },
    title: {
      fontSize: "20px",
      fontWeight: "600",
      marginBottom: "6px"
    },
    label: {
      fontSize: "14px",
      fontWeight: "500",
      marginTop: "4px"
    },
    input: {
      padding: "10px",
      borderRadius: "6px",
      border: "1px solid #cfcfcf",
      fontSize: "14px",
      outline: "none"
    },
    textarea: {
      padding: "10px",
      borderRadius: "6px",
      border: "1px solid #cfcfcf",
      resize: "vertical",
      fontSize: "14px",
      outline: "none",
      minHeight: "80px"
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Personal Information</h2>

      <label style={styles.label}>Name</label>
      <input
        style={styles.input}
        type="text"
        value={resume.personal.name}
        onChange={(e) => updateField("name", e.target.value)}
      />

      <label style={styles.label}>Title</label>
      <input
        style={styles.input}
        type="text"
        value={resume.personal.title}
        onChange={(e) => updateField("title", e.target.value)}
      />

      <label style={styles.label}>Email</label>
      <input
        style={styles.input}
        type="email"
        value={resume.personal.email}
        onChange={(e) => updateField("email", e.target.value)}
      />

      <label style={styles.label}>Phone</label>
      <input
        style={styles.input}
        type="text"
        value={resume.personal.phone}
        onChange={(e) => updateField("phone", e.target.value)}
      />

      <label style={styles.label}>Location</label>
      <input
        style={styles.input}
        type="text"
        value={resume.personal.location}
        onChange={(e) => updateField("location", e.target.value)}
      />

      <label style={styles.label}>Summary</label>
      <textarea
        style={styles.textarea}
        value={resume.personal.summary}
        onChange={(e) => updateField("summary", e.target.value)}
      />
    </div>
  );
}
