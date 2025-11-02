import ReportTemplate from "../ReportTemplate";

function Inventory() {
  return (
    <ReportTemplate
      slug="inventory"
      keyPrefix="intelligence_inventory"
      defaultTitle="Inventory & COGS Insights"
      defaultDescription="Monitor product usage, supplier costs, and stock movement across your network."
    />
  );
}

export default Inventory;
