const certifications = [
  {
    title: 'Python Programming',
    issuer: 'NSDC Skill India Digital Hub',
    duration: '40 Hours, Feb 2025',
  },
  {
    title: 'HTML5 & CSS3 Complete Course',
    issuer: 'Udemy',
    duration: 'Mar 2025',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-[#1e293b]">
      <div className="container mx-auto px-5">
        <h2 className="section-title text-white">Certifications</h2>
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-[#1e293b] p-8 rounded-xl shadow-lg border border-[#334155] transition-all hover:translate-x-2 hover:shadow-xl hover:border-[#6366f1]"
            >
              <h3 className="text-xl font-semibold mb-2 text-white">{cert.title}</h3>
              <p className="text-[#d1d5db] mb-2">{cert.issuer}</p>
              <span className="inline-block px-3 py-1 bg-[#334155] text-[#6366f1] rounded-full text-sm font-medium border border-[#334155]">
                {cert.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}