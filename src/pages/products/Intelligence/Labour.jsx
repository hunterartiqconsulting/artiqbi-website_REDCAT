import ReportTemplate from "../ReportTemplate";

function Labour() {
  return (
    <ReportTemplate
      slug="labour"
      keyPrefix="intelligence_labour"
      defaultTitle="Labour Insights"
      defaultDescription="Gain visibility into staffing, rostering, and labour cost performance across your network."
    />
  );
}

export default Labour;
