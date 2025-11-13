import { useResume } from "../../context/ResumeContext";
import { PDFDownloadLink, Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const ExportToPDF = () => {
  const { resume } = useResume();


  const styles = StyleSheet.create({
    page: {
      padding: 30,
      fontSize: 11,
      fontFamily: "Helvetica" // Default font
    },
    
    name: { fontSize: 20, fontFamily: "Helvetica-Bold" },
    title: { fontSize: 12, marginBottom: 10, color: "#555" },
    sectionTitle: {
      marginTop: 12,
      fontSize: 13,
      fontFamily: "Helvetica-Bold",
      borderBottom: "1px solid #000",
      marginBottom: 4,
      paddingBottom: 2
    },
    bullet: { marginLeft: 12, marginTop: 2 },
    itemContainer: { marginBottom: 5, marginTop: 4 },
    itemTitle: { fontFamily: "Helvetica-Bold", fontSize: 11 },
    itemSubtitle: { color: "#444", fontStyle: "italic", fontSize: 10, marginTop: 2 },
    itemDescription: { color: "#444", fontSize: 10, marginTop: 2 },
    itemYear: { color: "#555", fontSize: 10, marginTop: 2 }
  });


  const PDFResume = () => (
    <Document>
      <Page style={styles.page}>
        <Text style={styles.name}>{resume.personal.name}</Text>
        <Text style={styles.title}>{resume.personal.title}</Text>
        <Text>{resume.personal.email} | {resume.personal.phone} | {resume.personal.location}</Text>

        {resume.personal.summary && (
          <Text style={{ marginTop: 10 }}>{resume.personal.summary}</Text>
        )}

        {/* Skills */}
        {resume.skills.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Skills</Text>
            <Text>{resume.skills.join(", ")}</Text>
          </>
        )}

        {/* Experience (as "Projects") */}
        {resume.experience.length > 0 && (
          <>
            
            <Text style={styles.sectionTitle}>Projects</Text>
            {resume.experience.map((exp, i) => (
              <View key={i} style={styles.itemContainer}>
              
                <Text style={styles.itemTitle}>{exp.role}</Text>
                <Text style={styles.itemSubtitle}>{exp.company}</Text>
               
                {exp.bullets?.map((b, j) => (
                  <Text key={j} style={styles.bullet}>• {b}</Text>
                ))}
              </View>
            ))}
          </>
        )}

        {/* Education */}
        {resume.education.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Education</Text>
            {resume.education.map((edu, i) => (
              <View key={i} style={styles.itemContainer}>
                {/* FIX: Styled to match template */}
                <Text style={styles.itemTitle}>{edu.degree}</Text>
                <Text style={styles.itemSubtitle}>{edu.institution}</Text>
                <Text style={styles.itemYear}>{edu.year}</Text>
              </View>
            ))}
          </>
        )}

      
        {resume.certificates?.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Certificates</Text>
            {resume.certificates.map((cert, i) => (
              <View key={i} style={styles.itemContainer}>
                <Text style={styles.itemTitle}>{cert.name}</Text>
                <Text style={styles.itemDescription}>{cert.description}</Text>
              </View>
            ))}
          </>
        )}

       
        {resume.achievements?.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Achievements</Text>
            {resume.achievements.map((ach, i) => (
              <View key={i} style={styles.itemContainer}>
                <Text style={styles.itemTitle}>{ach.name}</Text>
                <Text style={styles.itemDescription}>{ach.description}</Text>
              </View>
            ))}
          </>
        )}
      </Page>
    </Document>
  );

  const buttonStyle = {
    padding: "10px 16px",
    background: "#111",
    color: "#fff",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    marginTop: "20px"
  };

  return (
    <PDFDownloadLink document={<PDFResume />} fileName="resume.pdf">
      {({ loading }) =>
        loading ? (
          <button style={buttonStyle} disabled>Generating PDF...</button>
        ) : (
          <button style={buttonStyle}>Download PDF</button>
        )
      }
    </PDFDownloadLink>
  );
};

export default ExportToPDF;