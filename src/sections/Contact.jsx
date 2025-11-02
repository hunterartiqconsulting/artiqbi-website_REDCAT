function Contact() {
  return (
    <section id="contact" className="w-full py-28 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold text-gray-800 mb-8">Get in Touch</h2>
        <p className="mb-12 text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Have a question or want to learn more about our services? 
          Fill out the form below and we’ll get back to you as soon as possible.
        </p>

        <form className="bg-gray-50 p-8 rounded-xl shadow-lg max-w-xl mx-auto grid gap-6">
          <div>
            <label className="block text-gray-700 mb-2">Name</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Message</label>
            <textarea
              rows="5"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Write your message here..."
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
