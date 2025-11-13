import { useResume } from '../../context/ResumeContext';

const AchievementsForm = () => {
    const { resume, setResume } = useResume();

    const addAchievement = () => {
        setResume({
            ...resume,
            achievements: [
                ...resume.achievements, 
                { name: '', description: '' }
            ]
        });
    };

    const updateAchievement = (index, field, value) => {
         const updated = [...resume.achievements];
         updated[index] = {...updated[index], [field]: value};
         setResume({...resume, achievements: updated});
    };

    const removeAchievement = (index) => {
        const updated = resume.achievements.filter((_, i) => i !== index);
        setResume({ ...resume, achievements: updated });
    };

    // Copied styles from your other forms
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
          marginTop: "10px",
          width: "fit-content"
        },
        block: {
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          padding: "12px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          background: "#fafafa"
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Achievements</h2>
            {resume.achievements.map((ach, index) => (
                <div key={index} style={styles.block}>
                    <label style={styles.label}>Achievement / Award</label>
                    <input
                        style={styles.input}
                        type="text"
                        value={ach.name}
                        onChange={(e) => updateAchievement(index, "name", e.target.value)}
                    />
                    <label style={styles.label}>Description (Optional)</label>
                    <input
                        style={styles.input}
                        type="text"
                        value={ach.description}
                        onChange={(e) => updateAchievement(index, "description", e.target.value)}
                    />
                    <button style={styles.removeButton} onClick={() => removeAchievement(index)}>
                        Remove
                    </button>
                </div>
            ))}
            <button style={styles.addButton} onClick={addAchievement}> 
                + Add Achievement
            </button>
        </div>
    );
};

export default AchievementsForm;