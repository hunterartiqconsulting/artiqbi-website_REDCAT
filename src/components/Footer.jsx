function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <p>© {new Date().getFullYear()} Artiq BI. All rights reserved.</p>
        <div className="space-x-6">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
