
import Augustus from "../assets/AugLogo.jpg";
import Boost from "../assets/Boost.png";
import Bounce from "../assets/Bounce.png";
import CaliPress from "../assets/Calipress.png";
import Chatime from "../assets/Chatime.jpg";    // could swap for png
import Fonda from "../assets/Fonda.png";
import Gami from "../assets/Gami.png";
import HB from "../assets/HB.png";              // Hog’s Breath
import MadMex from "../assets/MadMex.png";
import MaxBrenner from "../assets/MaxBrenner.png";
import Motto from "../assets/Motto.jpg";
import Oakberry from "../assets/Oakberry.png";
import TCG from "../assets/TCG.png";
import Wingstop from "../assets/Wingstop.png";
import YoChi from "../assets/YoChi.png";
import ElJ from "../assets/ELJ.png";
import Sanchurro from "../assets/Sanchurro.png";
import Darling from "../assets/Darling.png";
import Gongcha from "../assets/Gong-Cha.png";

function Clients() {
  const clientLogos = [
    { name: "SanChurro", logo: Sanchurro }, 
    { name: "Fonda", logo: Fonda },
    { name: "Boost", logo: Boost }, 
    { name: "Chatime", logo: Chatime }, 
    { name: "Bounce", logo: Bounce }, 
    { name: "Augustus", logo: Augustus },
    { name: "Cali Press", logo: CaliPress },
    { name: "Hog’s Breath Cafe", logo: HB }, 
    { name: "Mad Mex", logo: MadMex }, 
    { name: "Yo-Chi", logo: YoChi }, 
      { name: "El Jannah", logo: ElJ }, 
    { name: "Motto", logo: Motto },
    { name: "Max Brenner", logo: MaxBrenner },
    { name: "Oakberry", logo: Oakberry },
    { name: "Gami", logo: Gami }, 
    { name: "Gongcha", logo: Gongcha }, 
    { name: "Wingstop", logo: Wingstop }, 
    { name: "Darling Group", logo: Darling },
  ];

  return (
    <section className="w-full py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold text-gray-800 mb-16">
          Trusted by Leading Brands
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center">
          {clientLogos.map((c, idx) => (
            <div
              key={idx}
              className="flex justify-center items-center transform hover:scale-110 transition duration-300"
            >
              <img
                src={c.logo}
                alt={c.name}
                className="max-h-20 object-contain drop-shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Clients;
