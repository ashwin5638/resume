import {useResume} from '../../context/ResumeContext';


const EducationForm = () => {
    const { resume, setResume } = useResume()

    const addEducation = () => {
        setResume({
            ...resume,
            education : [
                ...resume.education, 
                {institution : '', degree: '', year : ''}
            ]
        })
    }

    const upDatedEducation = (index, field, value) => {
         const updated = [...resume.education]
         updated[index] = {...updated[index], [field] :value}
         setResume({...resume, education: updated})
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
    block: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      padding: "12px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      background: "#fafafa"
    }
  }

  return (
    <div style={styles.container}>
         <h2 style={styles.title}>Education</h2>

       {resume.education.map((edu, index) => (
             <div key={index} style={styles.block}>
            <label>Institution</label>
               <input
            style={styles.input}
            type="text"
            value={edu.institution}
            onChange={(e) => upDatedEducation(index, "institution", e.target.value)}
          />
            <label style={styles.label}>Degree / Course</label>
          <input
            style={styles.input}
            type="text"
            value={edu.degree}
            onChange={(e) => upDatedEducation(index, "degree", e.target.value)}
          />

           <label style={styles.label}>Year</label>
          <input
            style={styles.input}
            type="text"
            value={edu.year}
            onChange={(e) => upDatedEducation(index, "year", e.target.value)}
          />
             </div>
       ))}  

        <button style={styles.addButton} onClick={addEducation}> 
            + addEducation
        </button>

    </div>
  )

}

export default EducationForm