import ProjectCard from "./ProjectCard"

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Attractive Section Heading */}
       <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16
               text-gray-900 tracking-tight">
  Projects
  <span className="block mx-auto mt-4 w-24 h-[3px]
                   bg-gradient-to-r from-blue-500 to-purple-600
                   rounded-full"></span>
</h2>


        <div className="grid md:grid-cols-3 gap-8">
          <ProjectCard
            title="Book Management System"
            description="Book Management System that enables efficient management of books with features such as adding, updating, deleting, and retrieving book records from a relational database."
            tech="Java, SQL, JDBC"
          />
          <ProjectCard
            title="Portfolio Website"
            description="Responsive personal portfolio website."
            tech="React, Tailwind CSS"
          />
          <ProjectCard
            title="Spotify Website Clone"
            description="A Spotify website clone that recreates the core user interface and experience of Spotify with a responsive and modern design."
            tech="HTML5, CSS3, JavaScript(vanilla)"
          />
        </div>
      </div>
    </section>
  )
}
