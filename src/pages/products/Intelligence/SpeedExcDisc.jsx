import ReportTemplate from "../ReportTemplate";

function SpeedExcDisc() {
  return (
    <ReportTemplate
      slug="speed-exc-disc"
      keyPrefix="intelligence_speed"
      defaultTitle="Speed of Service, Exceptions & Discounts"
      defaultDescription="Monitor service times, exceptions, and discounting behaviour across sites to improve compliance, efficiency, and margin performance."
    />
  );
}

export default SpeedExcDisc;
