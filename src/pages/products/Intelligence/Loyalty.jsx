import ReportTemplate from "../ReportTemplate";

function Loyalty() {
  return (
    <ReportTemplate
      slug="loyalty"
      keyPrefix="intelligence_loyalty"
      defaultTitle="Loyalty Insights"
      defaultDescription="Measure loyalty, engagement, and campaign performance across your brand."
    />
  );
}

export default Loyalty;
