import ReportTemplate from "../ReportTemplate";

function Finance() {
  return (
    <ReportTemplate
      slug="finance"
      keyPrefix="intelligence_finance"
      defaultTitle="Finance Insights"
      defaultDescription="Connect your financial systems for integrated performance tracking across every store and cost centre."
    />
  );
}

export default Finance;
