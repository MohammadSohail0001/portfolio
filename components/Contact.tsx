'use client'

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    }

    const mailtoLink = `mailto:mdsohail8429@gmail.com?subject=Contact from ${encodeURIComponent(data.name as string)}&body=${encodeURIComponent((data.message as string) + '\n\nFrom: ' + (data.email as string))}`
    window.location.href = mailtoLink
    alert('Thank you for your message! Your email client will open shortly.')
    e.currentTarget.reset()
  }

  return (
    <section id="contact" className="py-20 bg-[#1e293b]">
      <div className="container mx-auto px-5">
        <h2 className="section-title text-white">Contact Me</h2>
        <p className="text-center text-lg text-[#d1d5db] mb-12">
          I'm always open to discussing new opportunities, internships, or collaborations.
        </p>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-6">
            <a
              href="mailto:mdsohail8429@gmail.com"
              className="flex items-center gap-4 p-6 bg-[#1e293b] border border-[#334155] rounded-xl text-[#d1d5db] font-medium transition-all hover:bg-gradient-to-r hover:from-[#6366f1] hover:to-[#8b5cf6] hover:text-white hover:-translate-y-1 hover:shadow-xl hover:border-transparent"
            >
              <span className="text-2xl">📧</span>
              <span>mdsohail8429@gmail.com</span>
            </a>
            <a
              href="tel:+918429488048"
              className="flex items-center gap-4 p-6 bg-[#1e293b] border border-[#334155] rounded-xl text-[#d1d5db] font-medium transition-all hover:bg-gradient-to-r hover:from-[#6366f1] hover:to-[#8b5cf6] hover:text-white hover:-translate-y-1 hover:shadow-xl hover:border-transparent"
            >
              <span className="text-2xl">📱</span>
              <span>+91 8429488048</span>
            </a>
            <a
              href="https://linkedin.com/in/mohammad-sohail-89993b389"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-[#1e293b] border border-[#334155] rounded-xl text-[#d1d5db] font-medium transition-all hover:bg-gradient-to-r hover:from-[#6366f1] hover:to-[#8b5cf6] hover:text-white hover:-translate-y-1 hover:shadow-xl hover:border-transparent"
            >
              <span className="text-2xl">💼</span>
              <span>LinkedIn Profile</span>
            </a>
            <a
              href="https://github.com/MohammadSohail0001"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-[#1e293b] border border-[#334155] rounded-xl text-[#d1d5db] font-medium transition-all hover:bg-gradient-to-r hover:from-[#6366f1] hover:to-[#8b5cf6] hover:text-white hover:-translate-y-1 hover:shadow-xl hover:border-transparent"
            >
              <span className="text-2xl">💻</span>
              <span>GitHub Profile</span>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 bg-[#1e293b] p-8 rounded-xl border border-[#334155]">
            <div className="flex flex-col">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="px-4 py-3 border border-[#334155] rounded-lg bg-[#0f172a] text-white placeholder-[#9ca3af] focus:outline-none focus:border-[#6366f1] focus:ring-4 focus:ring-[#6366f1]/10 transition-all"
              />
            </div>
            <div className="flex flex-col">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="px-4 py-3 border border-[#334155] rounded-lg bg-[#0f172a] text-white placeholder-[#9ca3af] focus:outline-none focus:border-[#6366f1] focus:ring-4 focus:ring-[#6366f1]/10 transition-all"
              />
            </div>
            <div className="flex flex-col">
              <textarea
                name="message"
                rows={5}
                placeholder="Your Message"
                required
                className="px-4 py-3 border border-[#334155] rounded-lg bg-[#0f172a] text-white placeholder-[#9ca3af] focus:outline-none focus:border-[#6366f1] focus:ring-4 focus:ring-[#6366f1]/10 transition-all resize-y min-h-[120px]"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3 bg-white text-[#6366f1] rounded-full font-medium transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}