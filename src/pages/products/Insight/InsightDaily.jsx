import ReportTemplate from "../ReportTemplate";

function InsightDailyEmail() {
  return (
    <ReportTemplate
      slug="insight-dailyemail"
      keyPrefix="insight_email"
      defaultTitle="Insight Daily Email"
      defaultDescription="Daily performance delivered straight to your inbox — combining key KPIs into one simple automated snapshot."
    />
  );
}

export default InsightDailyEmail;
