import ReportTemplate from "../ReportTemplate";

function TodayReport() {
  return (
    <ReportTemplate
      slug="today"
      keyPrefix="intelligence_today"
      defaultTitle="Today Report"
      defaultDescription="Get real-time visibility into daily performance across your stores, tracking sales, operations, and key metrics to stay in control every day."
    />
  );
}

export default TodayReport;
