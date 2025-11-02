import React from "react";

function DataIntegrations() {
  return (
    <div className="relative w-full flex justify-center items-center mt-10 lg:mt-0">
      {/* --- Central Node --- */}
      <div className="absolute z-20 flex flex-col items-center text-center">
<       div classNaSme="bg-transparent px-10 py-6 rounded-2xl">
          <h3 className="text-2xl font-semibold text-white">Artiq BI</h3>
          <p className="text-sm text-white/80">Seamless Integrations</p>
        </div>
      </div>

      {/* --- Orbit Container --- */}
      <div className="relative w-[640px] h-[640px] flex justify-center items-center">
        {/* Orbit Rings */}
        <div className="absolute inset-0 rounded-full border border-white shadow-[0_0_20px_rgba(255,255,255,0.25)] animate-pulse-slow"></div>
        <div className="absolute inset-[190px] rounded-full border border-white shadow-[0_0_25px_rgba(255,255,255,0.15)] animate-pulse-slower"></div>

        {/* POS Systems (Top) */}
        <div className="absolute top-[50px] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <h4 className="text-white uppercase text-xs tracking-widest mb-2">
            POS Systems
          </h4>
          <div className="flex gap-4 flex-wrap justify-center">
            {["Redcat_Logo.png", "Task.png", "revel.jpeg"].map((logo, i) => (
              <img
                key={`pos-${i}`}
                src={`/src/assets/IntegrationLogos/${logo}`}
                alt={logo}
                className="h-10 w-auto object-contain hover:scale-110 transition duration-300"
              />
            ))}
          </div>
        </div>

        {/* Workforce & HR (Right) */}
        <div className="absolute right-[20px] top-1/2 -translate-y-1/2 flex flex-col items-center">
          <h4 className="text-white uppercase text-xs tracking-widest mb-2">
            Workforce & HR
          </h4>
          <div className="flex flex-col gap-3 items-center">
            {[
              "Deputy.png",
              "Tanda.png",
              "ento.png",
              "employhero.png",
              "keypay.png",
              "go1.png",
            ].map((logo, i) => (
              <img
                key={`hr-${i}`}
                src={`/src/assets/IntegrationLogos/${logo}`}
                alt={logo}
                className="h-10 w-auto object-contain hover:scale-110 transition duration-300"
              />
            ))}
          </div>
        </div>

        {/* Finance & Inventory (Bottom) */}
        <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <h4 className="text-white uppercase text-xs tracking-widest mb-2">
            Finance & Inventory
          </h4>
          <div className="flex gap-4 flex-wrap justify-center">
            {[
              "xero.png",
              "netsuite.png",
              "marketman.png",
              "unleashed.png",
              "restoke.png",
              "supy.png",
              "fingermark.jpeg",
            ].map((logo, i) => (
              <img
                key={`fin-${i}`}
                src={`/src/assets/IntegrationLogos/${logo}`}
                alt={logo}
                className="h-10 w-auto object-contain hover:scale-110 transition duration-300"
              />
            ))}
          </div>
        </div>

        {/* Digital & Operations (Left) */}
        <div className="absolute left-[50px] top-1/2 -translate-y-1/2 flex flex-col items-center">
          <h4 className="text-white uppercase text-xs tracking-widest mb-2">
            Digital & Operations
          </h4>
          <div className="flex flex-col gap-3 items-center">
            {[
              "shopify.png",
              "UberEats.png",
              "opsCentral.png",
              "reviewtrackers.png",
              "OpenWeather.png",
              "gmail.png",
            ].map((logo, i) => (
              <img
                key={`dig-${i}`}
                src={`/src/assets/IntegrationLogos/${logo}`}
                alt={logo}
                className="h-10 w-auto object-contain hover:scale-110 transition duration-300"
              />
            ))}
          </div>
        </div>
      </div>

      {/* --- Orbit Pulse Animation --- */}
      <style>{`
        @keyframes pulse-slow {
          0%,100% {opacity:0.6;transform:scale(1);}
          50% {opacity:1;transform:scale(1.02);}
        }
        @keyframes pulse-slower {
          0%,100% {opacity:0.4;transform:scale(1);}
          50% {opacity:0.8;transform:scale(1.03);}
        }
        .animate-pulse-slow {animation:pulse-slow 5s ease-in-out infinite;}
        .animate-pulse-slower {animation:pulse-slower 7s ease-in-out infinite;}
      `}</style>
    </div>
  );
}

export default DataIntegrations;
