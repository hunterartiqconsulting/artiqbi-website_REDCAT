function UseCases() {
  const departments = [
    {
      name: "Marketing",
      description:
        "Drives promotions, loyalty, and brand awareness. Uses BI to measure campaign ROI, track promo uplift, and understand customer behaviour.",
    },
    {
      name: "Finance",
      description:
        "Oversees financial performance and profitability. Uses BI to monitor P&L, track budgets, and analyse sales trends by brand and region.",
    },
    {
      name: "Product Team",
      description:
        "Manages menu mix, pricing, and new product performance. Uses BI to identify top sellers, track seasonal shifts, and analyse margins.",
    },
    {
      name: "Operations",
      description:
        "Ensures efficient day-to-day store execution. Uses BI to monitor speed of service, exceptions, labour, and store-level KPIs.",
    },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Use Cases</h1>
      <p className="text-gray-600 mb-8">
        Explore how different parts of your food retail business benefit from
        Artiq BI’s analytics reports.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {departments.map((dept) => (
          <div
            key={dept.name}
            className="p-6 bg-white border rounded-lg shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold mb-2">{dept.name}</h2>
            <p className="text-gray-700">{dept.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UseCases;
