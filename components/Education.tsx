const education = [
  {
    year: 'Current',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'DRK College of Engineering and Technology, Hyderabad',
    grade: 'CGPA: 7.33 (Till Date)',
  },
  {
    year: '2021',
    degree: 'Intermediate',
    institution: 'Sri Gayatri Junior College, Hyderabad',
    grade: 'CGPA: 8.37',
  },
  {
    year: '2019',
    degree: 'Secondary School',
    institution: 'Pragathi Vidyanikethan School, Hyderabad',
    grade: 'Grade: 9.8 / 10',
  },
]

export default function Education() {
  return (
    <section id="education" className="py-20 bg-[#0f172a]">
      <div className="container mx-auto px-5">
        <h2 className="section-title text-white">Education</h2>
        <div className="max-w-3xl mx-auto relative pl-8">
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#6366f1] to-[#8b5cf6]" />
          {education.map((edu, index) => (
            <div key={index} className="flex gap-8 mb-12 relative">
              <div className="absolute -left-[1.75rem] top-2 w-3 h-3 bg-[#6366f1] rounded-full border-[3px] border-[#0f172a] shadow-[0_0_0_3px_#6366f1]" />
              <div className="min-w-[80px] font-semibold text-[#6366f1]">{edu.year}</div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-white">{edu.degree}</h3>
                <p className="text-[#d1d5db] mb-1">{edu.institution}</p>
                <p className="text-[#6366f1] font-medium">{edu.grade}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}