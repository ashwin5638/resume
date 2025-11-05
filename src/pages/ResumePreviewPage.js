import TemplateClassic from '../component/Templates/TemplateClassic';

import ExportToPDF from '../component/Export/ExportToPDF';

export default function ResumePreviewPage() {

  const styles = {
    container: {
      padding: "30px",
      maxWidth: "900px",
      margin: "0 auto"
    },
    backButton: {
      padding: "10px 14px",
      background: "#444",
      color: "#fff",
      borderRadius: "6px",
      textDecoration: "none",
      fontSize: "14px",
      marginBottom: "20px",
      display: "inline-block"
    }
  };

  return (
    <div style={styles.container}>
      <a href="/" style={styles.backButton}>← Edit Resume</a>

      {/* Switch template here. Choose one: */}
      <TemplateClassic />
      {/* <TemplateModern /> */}

      <ExportToPDF />
    </div>
  );
}
