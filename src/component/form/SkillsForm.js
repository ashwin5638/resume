import { useState } from "react";
import { useResume } from "../../context/ResumeContext";    


const SkillsForm = () => {
   
   const { resume, setResume } = useResume();
   const [skillInput, setSkillInput]  = useState('')

    const addSkill = () => {
    if (!skillInput.trim()) return;
    setResume({ ...resume, skills: [...resume.skills, skillInput.trim()] });
    setSkillInput("");
  }

  const removeSkill = (index) => {
    const updated = resume.skills.filter((_, i) => i !== index);
    setResume({ ...resume, skills: updated });
  }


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
    inputRow: {
      display: "flex",
      gap: "8px",
      alignItems: "center"
    },
    input: {
      flex: 1,
      padding: "10px",
      borderRadius: "6px",
      border: "1px solid #cfcfcf",
      fontSize: "14px",
      outline: "none"
    },
    addButton: {
      padding: "10px 14px",
      borderRadius: "6px",
      background: "#007bff",
      border: "none",
      color: "#fff",
      cursor: "pointer",
      fontSize: "14px"
    },
    skillTag: {
      display: "flex",
      alignItems: "center",
      padding: "6px 10px",
      borderRadius: "6px",
      background: "#ececec",
      fontSize: "14px",
      fontWeight: "500",
      width: "fit-content"
    },
    removeBtn: {
      marginLeft: "8px",
      cursor: "pointer",
      fontWeight: "700",
      color: "#cc0000"
    },
    skillsList: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px"
    }
  };

  return (
     <div style={styles.container}>
      <h2 style={styles.title}>Skills</h2>
    <div style={styles.inputRow}>
        <input 
            type="text"
            onChange={(e) => setSkillInput(e.target.value)}
            value={skillInput}
            placeholder="Add a skill"
            style={styles.input}
        />
        <button onClick={addSkill} style={styles.addButton}>Add</button>
    </div>

    <div style={styles.skillsList}>
        {/* FIX 3: Changed resume.skill to resume.skills */}
        {resume.skills.map((skill, index) => (
            <div key={index} style={styles.skillTag}>
                {skill}
                {/* FIX 4: Changed style from styles.addButton to styles.removeBtn */}
                <span style={styles.removeBtn} onClick={() => removeSkill(index)}>x</span>
            </div>
        ))}
    </div>
      </div>
  )


}

export default SkillsForm