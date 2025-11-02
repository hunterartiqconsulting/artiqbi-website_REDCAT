import { motion } from "framer-motion";
import logo from "../assets/ARTIQ-BI-ICON.jpg";

import {
  Settings,
  Megaphone,
  BarChart3,
  Users,
  Package,
  ClipboardList,
  DollarSign,
  Timer,
} from "lucide-react";

function IntegrationMap() {
  // ✅ Softer, pastel-style colours
  const nodes = [
    { label: "OPS", icon: <Settings size={26} />, color: "#f3b37a", x: 0, y: 0 },
    { label: "MARKETING", icon: <Megaphone size={26} />, color: "#7dd9a4", x: 230, y: 0 },
    { label: "SALES", icon: <BarChart3 size={26} />, color: "#f2a2c1", x: 460, y: 0 },
    { label: "LABOUR", icon: <Users size={26} />, color: "#f6de84", x: 0, y: 170 },
    { label: "PRODUCTS", icon: <ClipboardList size={26} />, color: "#f6a6a6", x: 460, y: 170 },
    { label: "INVENTORY", icon: <Package size={26} />, color: "#f8c48b", x: 0, y: 320 },
    { label: "SPEED OF SERVICE", icon: <Timer size={26} />, color: "#91d4e9", x: 230, y: 320 },
    { label: "FINANCE", icon: <DollarSign size={26} />, color: "#a6c7f4", x: 460, y: 320 },
  ];

  const center = { x: 230, y: 160 };

  return (
    <div
      className="relative flex items-center justify-center bg-transparent"
      style={{
        width: "800px",
        height: "600px",
        transform: "translateY(90px) translateX(90px) scale(1.35)",
        transformOrigin: "center center",
      }}
    >
      {/* connector lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {nodes.map((n, i) => {
          const nodeX = n.x + 100;
          const nodeY = n.y + 50;
          const cx = center.x + 100;
          const cy = center.y + 60;

          let path = "";

          // Left side (OPS, LABOUR, INVENTORY)
          if (n.x === 0) {
            let yOffset = 0;
            if (n.label === "OPS") yOffset = -25;
            if (n.label === "LABOUR") yOffset = 0;
            if (n.label === "INVENTORY") yOffset = 25;

            path = `
              M ${nodeX},${nodeY}
              H ${cx - 140}
              V ${cy + yOffset}
              H ${cx}
            `;
          }

          // Right side (SALES, PRODUCTS, FINANCE)
          else if (n.x === 460) {
            let yOffset = 0;
            if (n.label === "SALES") yOffset = -25;
            if (n.label === "PRODUCTS") yOffset = 0;
            if (n.label === "FINANCE") yOffset = 25;

            path = `
              M ${nodeX},${nodeY}
              H ${cx + 90}
              V ${cy + yOffset}
              H ${cx}
            `;
          }

          // Straight vertical (Marketing, Speed of Service)
          else if (n.label === "MARKETING" || n.label === "SPEED OF SERVICE") {
            const xOffset = -20; // move lines 20px to the left
            path = `M ${nodeX + xOffset},${nodeY} V ${cy}`;
          }

          return (
            <motion.path
              key={i}
              d={path}
              stroke={n.color}
              strokeWidth="5"
              fill="none"
              strokeOpacity="0.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              shapeRendering="geometricPrecision"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: i * 0.05 }}
            />
          );
        })}
      </svg>

      {/* Center image - static (not clickable) */}
      <div
        className="absolute z-10"
        style={{
          top: center.y + 55,
          left: center.x + 78,
          transform: "translate(-50%, -50%)",
          position: "absolute",
        }}
      >
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          src={logo}
          alt="artiqbi"
          className="shadow-xl rounded-2xl"
          style={{
            width: "110px",
            height: "auto",
            transformOrigin: "center center",
            willChange: "transform",
          }}
        />
      </div>

      {/* Outer nodes - static (no navigation) */}
      {nodes.map((n, i) => (
        <motion.div
          key={i}
          whileHover={{
            scale: 1.08,
            backgroundColor: n.color, // ✅ match hover color to outline
            color: "#0a1f44", // ✅ switch text to dark blue for contrast
          }}
          transition={{ type: "spring", stiffness: 250, damping: 15 }}
          className="absolute flex flex-col items-center justify-center border-2 rounded-xl w-40 h-24 bg-[#0a1f44] transition z-20 shadow-lg"
          style={{
            top: n.y,
            left: n.x,
            borderColor: n.color,
            color: n.color,
          }}
        >
          <div className="mb-1">{n.icon}</div>
          <span className="text-sm font-semibold">{n.label}</span>
        </motion.div>
      ))}
    </div>
  );
}

export default IntegrationMap;
