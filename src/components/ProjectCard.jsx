export default function ProjectCard({ title, description, tech }) {
  return (
    <div
      className="group relative bg-white border border-gray-200
                 rounded-2xl p-6 shadow-sm
                 hover:shadow-2xl hover:-translate-y-3
                 transition-all duration-300 ease-out
                 animate-[fadeInUp_0.9s_ease-out]"
    >
      {/* subtle hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-blue-100
                      opacity-0 group-hover:opacity-40
                      transition-opacity duration-300 -z-10"></div>

      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
        {title}
      </h3>

      <p className="mt-3 text-sm text-gray-600 leading-relaxed">
        {description}
      </p>

      <p className="mt-4 text-xs font-medium text-blue-600 bg-blue-50
                    inline-block px-3 py-1 rounded-full">
        {tech}
      </p>
    </div>
  )
}
