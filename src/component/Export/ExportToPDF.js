import { useResume } from "../../context/ResumeContext";
import { PDFDownloadLink, Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const ExportToPDF = () => {
  const { resume } = useResume();

  const styles = StyleSheet.create({
    page: {
      padding: 30,
      fontSize: 11,
      fontFamily: "Helvetica"
    },
    name: { fontSize: 20, fontWeight: "bold" },
    title: { fontSize: 12, marginBottom: 10, color: "#555" },
    sectionTitle: {
      marginTop: 12,
      fontSize: 13,
      fontWeight: "bold",
      borderBottom: "1px solid #000",
      marginBottom: 4,
      paddingBottom: 2
    },
    bullet: { marginLeft: 12 }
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

        {/* Experience */}
        {resume.experience.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Experience</Text>
            {resume.experience.map((exp, i) => (
              <View key={i} style={{ marginBottom: 6 }}>
                <Text>{exp.role} — {exp.company}</Text>
                <Text style={{ color: "#555" }}>{exp.startDate} - {exp.endDate}</Text>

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
              <View key={i} style={{ marginBottom: 4 }}>
                <Text>{edu.degree} — {edu.institution}</Text>
                <Text style={{ color: "#555" }}>{edu.year}</Text>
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
