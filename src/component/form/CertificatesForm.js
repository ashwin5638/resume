import { useResume } from '../../context/ResumeContext';

const CertificatesForm = () => {
    const { resume, setResume } = useResume();

    const addCertificate = () => {
        setResume({
            ...resume,
            certificates: [
                ...resume.certificates, 
                { name: '', description: '' }
            ]
        });
    };

    const updateCertificate = (index, field, value) => {
         const updated = [...resume.certificates];
         updated[index] = {...updated[index], [field]: value};
         setResume({...resume, certificates: updated});
    };

    const removeCertificate = (index) => {
        const updated = resume.certificates.filter((_, i) => i !== index);
        setResume({ ...resume, certificates: updated });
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
            <h2 style={styles.title}>Certificates</h2>
            {resume.certificates.map((cert, index) => (
                <div key={index} style={styles.block}>
                    <label style={styles.label}>Certificate Name</label>
                    <input
                        style={styles.input}
                        type="text"
                        value={cert.name}
                        onChange={(e) => updateCertificate(index, "name", e.target.value)}
                    />
                    <label style={styles.label}>Description (Optional)</label>
                    <input
                        style={styles.input}
                        type="text"
                        value={cert.description}
                        onChange={(e) => updateCertificate(index, "description", e.target.value)}
                    />
                    <button style={styles.removeButton} onClick={() => removeCertificate(index)}>
                        Remove
                    </button>
                </div>
            ))}
            <button style={styles.addButton} onClick={addCertificate}> 
                + Add Certificate
            </button>
        </div>
    );
};

export default CertificatesForm;