import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white text-center pt-20 pb-10 px-5 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="mb-8 animate-fade-in-up">
          <Image
            src="https://media.licdn.com/dms/image/v2/D4D03AQGSslbZL7b3hA/profile-displayphoto-scale_400_400/B4DZnyiu2qHYAk-/0/1760710816481?e=1770249600&v=beta&t=YEzITTR-wHqfbDYgdy7UKQ-EAd8LG5fzwLbWnYBiIOs"
            alt="Mohammad Sohail"
            width={180}
            height={180}
            className="w-44 h-44 rounded-full object-cover border-[5px] border-white/30 shadow-2xl mx-auto transition-transform hover:scale-105"
            priority
          />
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in-up [animation-delay:0.2s] opacity-0 [animation-fill-mode:forwards]">
          Mohammad Sohail
        </h1>

        <p className="text-xl md:text-2xl mb-6 opacity-95 animate-fade-in-up [animation-delay:0.4s] opacity-0 [animation-fill-mode:forwards]">
          Computer Science Student | Software Developer
        </p>

        <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto opacity-90 leading-relaxed animate-fade-in-up [animation-delay:0.6s] opacity-0 [animation-fill-mode:forwards]">
          I am a passionate Computer Science Engineering student with a strong interest in software
          development, web technologies, and applied machine learning. I enjoy building real-world
          projects and continuously improving my technical skills.
        </p>

        <div className="flex gap-4 justify-center flex-wrap animate-fade-in-up [animation-delay:0.8s] opacity-0 [animation-fill-mode:forwards]">
          <a
            href="#projects"
            className="px-8 py-3 bg-white text-[#6366f1] rounded-full font-medium transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 bg-transparent text-white border-2 border-white rounded-full font-medium transition-all hover:bg-white hover:text-[#6366f1] hover:-translate-y-0.5"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}