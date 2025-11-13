import { useResume } from "../../context/ResumeContext";

const ExperienceForm = () => {
  
  const { resume, setResume } = useResume();


  const addExperience = () => {
    setResume({
      ...resume,
      experience: [
        ...resume.experience,
        { company: "", role: "", startDate: "", endDate: "", bullets: [""] },
      ],
    });
  };
  

  const removeExperience = (index) => {
    const updated = resume.experience.filter((_, i) => i !== index);
    setResume({ ...resume, experience: updated });
  };

  const updateField = (index, field, value) => {
    const updated = [...resume.experience];
    updated[index] = { ...updated[index], [field]: value };
    setResume({ ...resume, experience: updated });
  };

  const addBullet = (expIndex) => {
    const updated = [...resume.experience];
    updated[expIndex].bullets.push("");
    setResume({ ...resume, experience: updated });
  };

  const updateBullet = (expIndex, bulletIndex, value) => {
    const updated = [...resume.experience];
    updated[expIndex].bullets[bulletIndex] = value;
    setResume({ ...resume, experience: updated });
  };

  const removeBullet = (expIndex, bulletIndex) => {
    const updated = [...resume.experience];
    updated[expIndex].bullets = updated[expIndex].bullets.filter(
      (_, i) => i !== bulletIndex
    );
    setResume({ ...resume, experience: updated });
  };

  // Inline styles (copied from your other form components for consistency)
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "14px",
      padding: "20px",
      background: "#ffffff",
      borderRadius: "10px",
      border: "1px solid #e0e0e0",
      width: "100%",
      maxWidth: "600px",
      marginTop: "20px",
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
    addButton: {
      padding: "10px",
      borderRadius: "6px",
      background: "#007bff",
      border: "none",
      color: "#fff",
      cursor: "pointer",
      marginTop: "10px"
    },
     removeButton: {
      padding: "5px 10px",
      borderRadius: "6px",
      background: "#dc3545",
      border: "none",
      color: "#fff",
      cursor: "pointer",
      fontSize: "12px",
    },
    block: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      padding: "12px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      background: "#fafafa"
    },
     bulletInput: {
      display: "flex",
      gap: "8px",
      alignItems: "center"
    }
  };

  // FIX 3: Added the missing JSX return block to render the form
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Experience</h2>

      {resume.experience.map((exp, index) => (
        <div key={index} style={styles.block}>
          <label style={styles.label}>Company</label>
          <input
            style={styles.input}
            type="text"
            value={exp.company}
            onChange={(e) => updateField(index, "company", e.target.value)}
          />
          <label style={styles.label}>Role</label>
          <input
            style={styles.input}
            type="text"
            value={exp.role}
            onChange={(e) => updateField(index, "role", e.target.value)}
          />
          <label style={styles.label}>Start Date</label>
          <input
            style={styles.input}
            type="text"
            value={exp.startDate}
            onChange={(e) => updateField(index, "startDate", e.target.value)}
          />
          <label style={styles.label}>End Date</label>
          <input
            style={styles.input}
            type="text"
            value={exp.endDate}
            onChange={(e) => updateField(index, "endDate", e.target.value)}
          />

          <label style={styles.label}>Bullet Points</label>
          {exp.bullets.map((bullet, bIndex) => (
            <div key={bIndex} style={styles.bulletInput}>
              <input
                style={{ ...styles.input, flex: 1 }}
                type="text"
                value={bullet}
                onChange={(e) => updateBullet(index, bIndex, e.target.value)}
              />
              <button 
                style={styles.removeButton} 
                onClick={() => removeBullet(index, bIndex)}>X</button>
            </div>
          ))}
          <button 
            style={{...styles.addButton, marginTop: 5, background: "#28a745"}} 
            onClick={() => addBullet(index)}>+ Add Bullet</button>

           <button 
            style={{...styles.removeButton, marginTop: 10}} 
            onClick={() => removeExperience(index)}>Remove This Experience</button>
        </div>
      ))}

      <button style={styles.addButton} onClick={addExperience}>
        + Add Experience
      </button>
    </div>
  );
};

export default ExperienceForm;