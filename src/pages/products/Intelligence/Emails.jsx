import ReportTemplate from "../ReportTemplate";

function EmailedReport() {
  return (
    <ReportTemplate
      slug="emailed"
      keyPrefix="intelligence_emailed"
      defaultTitle="Emailed Reports"
      defaultDescription="Automated daily, weekly, or monthly reports delivered directly to your inbox — keeping teams informed without lifting a finger."
    />
  );
}

export default EmailedReport;
