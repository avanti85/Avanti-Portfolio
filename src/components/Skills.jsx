const skills = [
  "Java",
  "SQL",
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Tailwind CSS",
  "Git & GitHub"
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16
                       text-gray-900 tracking-tight">
          Skills
          <span className="block mx-auto mt-4 w-24 h-[3px]
                           bg-gradient-to-r from-blue-500 to-purple-600
                           rounded-full"></span>
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200
                         p-6 text-center
                         shadow-sm hover:shadow-xl
                         hover:-translate-y-2 hover:border-purple-300
                         transition-all duration-300 ease-out"
            >
              <span className="text-sm md:text-base font-semibold
                               text-gray-800
                               group-hover:text-purple-600
                               transition-colors">
                {skill}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
