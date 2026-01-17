const skills = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java (Beginner)'],
  },
  {
    category: 'Web Technologies',
    items: ['HTML', 'CSS', 'MySQL'],
  },
  {
    category: 'Machine Learning & AI',
    items: [
      'Basic Machine Learning concepts',
      'Model building and evaluation',
      'Text classification and automation',
    ],
  },
  {
    category: 'Tools & Platforms',
    items: ['GitHub', 'FastAPI', 'Google Text-to-Speech (gTTS)'],
  },
  {
    category: 'Soft Skills',
    items: ['Problem Solving', 'Team Collaboration', 'Communication', 'Adaptability'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-[#0f172a]">
      <div className="container mx-auto px-5">
        <h2 className="section-title text-white">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className="bg-[#1e293b] p-8 rounded-xl shadow-lg border border-[#334155] transition-all hover:-translate-y-1 hover:shadow-xl hover:border-[#6366f1]"
            >
              <h3 className="text-xl font-semibold mb-4 text-[#6366f1]">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-[#334155] text-[#d1d5db] rounded-full text-sm border border-[#334155] transition-all hover:bg-[#6366f1] hover:text-white hover:scale-105 hover:border-[#6366f1]"
                  >
                    {skill}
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