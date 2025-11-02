import ReportTemplate from "../ReportTemplate";

function Ops() {
  return (
    <ReportTemplate
      slug="ops"
      keyPrefix="intelligence_ops"
      defaultTitle="Operations Insights"
      defaultDescription="Real-time visibility into day-to-day store operations, empowering teams to monitor performance, identify exceptions, and drive consistency across the network."
    />
  );
}

export default Ops;
