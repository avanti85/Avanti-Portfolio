export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold mb-14
                       text-white tracking-tight">
          Let’s Connect
          <span className="block mx-auto mt-4 w-24 h-[3px]
                           bg-gradient-to-r from-blue-500 to-purple-500
                           rounded-full"></span>
        </h2>

        {/* Contact Info */}
        <div className="space-y-4 text-lg text-gray-300">
          <p className="hover:text-white transition-colors duration-300">
            📧 <span className="font-medium">dahibhateavanti@email.com</span>
          </p>

          <p className="hover:text-white transition-colors duration-300">
            📞 <span className="font-medium">+91-9545287064</span>
          </p>
        </div>

        {/* Description */}
        <p className="mt-8 max-w-xl mx-auto text-gray-400 leading-relaxed">
          Feel free to reach out for opportunities, collaborations, or just
          a friendly hello. I’m always open to discussing new ideas.
        </p>

        {/* Footer Line */}
        <div className="mt-12 text-sm text-gray-500">
          © {new Date().getFullYear()} Avanti • All Rights Reserved
        </div>
      </div>
    </section>
  )
}
