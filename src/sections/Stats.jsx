import { motion } from "framer-motion";
import { Globe, Store, Building2, Link2 } from "lucide-react";

function Stats() {
  const stats = [
    {
      icon: <Building2 size={36} className="text-white" />,
      value: "32+",
      label: "Retail Brands Supported",
    },
    {
      icon: <Store size={36} className="text-white" />,
      value: "1400+",
      label: "Stores Reporting Daily",
    },
    {
      icon: <Globe size={36} className="text-white" />,
      value: "4",
      label: (
        <>
          Countries <br />
          <span className="text-sm text-[#0a1f44] opacity-90">
            (Australia, UK, SE Asia, NZ)
          </span>
        </>
      ),
    },
    {
      icon: <Link2 size={36} className="text-white" />,
      value: "28+",
      label: "Data Sources Integrated",
    },
  ];

  return (
    <section className="bg-white py-24 px-6 lg:px-24 border-t border-gray-100">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-[#0a1f44] mb-6"
        >
          By the Numbers
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gray-600 text-lg mb-16 max-w-2xl mx-auto"
        >
          Powering smarter decision-making for multi-site retail operators —
          delivering speed, accuracy, and insight at scale.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-4 flex justify-center items-center bg-[#0a1f44] w-16 h-16 rounded-2xl shadow-md group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <span className="text-5xl font-bold text-[#0a1f44] group-hover:text-[#1e5fba] transition-colors duration-300">
                {stat.value}
              </span>
              <p className="text-[#0a1f44] font-medium mt-2 text-center">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
