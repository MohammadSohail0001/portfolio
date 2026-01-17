const projects = [
  {
    icon: '🎥',
    title: 'Video Summarizer using gTTS',
    description:
      'Developed a tool that summarizes video or audio content and converts the summarized text into speech using Google Text-to-Speech. This project improves content accessibility and saves time for users.',
    technologies: ['Python', 'gTTS'],
  },
  {
    icon: '📰',
    title: 'Fake News Detection System',
    description:
      'Built a machine learning model that classifies news articles as real or fake using text preprocessing and classification techniques. This project focuses on applying ML concepts to real-world problems.',
    technologies: ['Python', 'Machine Learning', 'NLP'],
  },
  {
    icon: '🤖',
    title: 'Chatbot',
    description:
      'Created an interactive chatbot in Python that responds to user queries. The chatbot demonstrates logic handling, text processing, and conversational flow.',
    technologies: ['Python'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-[#1e293b]">
      <div className="container mx-auto px-5">
        <h2 className="section-title text-white">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#1e293b] p-10 rounded-xl shadow-lg border border-[#334155] text-center transition-all hover:-translate-y-2 hover:shadow-xl hover:border-[#6366f1]"
            >
              <div className="text-5xl mb-4">{project.icon}</div>
              <h3 className="text-2xl font-semibold mb-4 text-white">{project.title}</h3>
              <p className="text-[#d1d5db] mb-6 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1.5 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}