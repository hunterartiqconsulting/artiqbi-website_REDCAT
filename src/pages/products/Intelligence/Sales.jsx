import ReportTemplate from "../ReportTemplate";

function Sales() {
  return (
    <ReportTemplate
      slug="sales"
      keyPrefix="intelligence_sales"
      defaultTitle="Sales Report"
      defaultDescription="Daily and weekly sales insights across locations."
    />
  );
}

export default Sales;
