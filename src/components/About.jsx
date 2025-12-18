export default function About() {
  return (
    <section
      id="about"
      className="py-28 bg-white dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16
                       text-gray-900 dark:text-gray-100 tracking-tight">
          About Me
          <span className="block mx-auto mt-4 w-24 h-[3px]
                           bg-gradient-to-r from-blue-500 to-purple-600
                           rounded-full"></span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="text-gray-700 dark:text-gray-300 space-y-5 text-sm md:text-base leading-relaxed">
            <p>
              I am a passionate <span className="font-semibold text-purple-600 dark:text-purple-400">
              Full Stack Java Developer
              </span> with a strong foundation in building responsive and user-friendly web applications.
            </p>

            <p>
              I enjoy working with technologies like Java, SQL, React, Node.js,
              and modern CSS frameworks to create efficient and scalable solutions.
            </p>

            <p>
              As a continuous learner, I focus on improving my problem-solving skills
              and writing clean, maintainable code while exploring new tools and best practices.
            </p>
          </div>

          {/* Right Highlight Cards */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow
                            hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400">
                2+
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Projects Completed
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow
                            hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400">
                Full Stack
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Development
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow
                            hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400">
                Problem Solving
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Logical & Analytical
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow
                            hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400">
                Continuous
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Learning
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
