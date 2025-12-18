import { FaGithub, FaLinkedin, FaHackerrank } from "react-icons/fa"

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50 border-b border-purple-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-2xl font-extrabold text-purple-600 tracking-wide hover:text-purple-700 transition">
         A | Portfolio
        </h1>

        <div className="hidden md:flex space-x-8 font-medium">
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-gray-700 transition duration-300
                         hover:text-purple-600
                         after:absolute after:left-0 after:-bottom-1
                         after:h-[2px] after:w-0 after:bg-purple-600
                         hover:after:w-full after:transition-all"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex space-x-5 text-xl text-gray-700">
          <a
            href="https://github.com/avanti85"
            target="_blank"
            className="hover:text-purple-600 hover:scale-110 transition-transform duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/avanti-dahibhate-501716276/"
            target="_blank"
            className="hover:text-purple-600 hover:scale-110 transition-transform duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://www.hackerrank.com/profile/dahibhateavanti"
            target="_blank"
            className="hover:text-purple-600 hover:scale-110 transition-transform duration-300"
          >
            <FaHackerrank />
          </a>
        </div>
      </div>
    </nav>
  )
}
