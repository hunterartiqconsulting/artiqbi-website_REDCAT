import Navbar from "../components/Navbar"
import Hero from "../sections/Hero"
import Contact from "../sections/Contact"
import Clients from "../sections/Clients"
import Testimonials from "../sections/Testimonials.jsx"
import Stats from "../sections/Stats";
import Footer from "../components/Footer"

function Home() {
  return (
    <div className="bg-gray-50 text-gray-900">
      <Navbar />
      <Hero />
      <Stats />
      <Clients /> 
      <Testimonials /> 
      <Contact />
      <Footer />
    </div>
  )
}

export default Home
