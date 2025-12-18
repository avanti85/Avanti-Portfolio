export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-28
                 bg-[url('https://plus.unsplash.com/premium_photo-1681666713641-8d722b681edc?q=80&w=1810&auto=format&fit=crop')]
                 bg-cover bg-center bg-no-repeat relative"
    >
      {/* Background overlay */}
      <div className="absolute inset-0 backdrop-blur-[2px] bg-white/30"></div>

      <div
        className="relative text-center max-w-xl px-6
                   animate-[fadeIn_1.2s_ease-out]"
      >
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug">
          Hello, I’m <span className="font-bold"><i>Avantii</i></span>

          <span className="block text-purple-700 mt-2 font-semibold h-9 overflow-hidden">
  <span className="block animate-textChange">
    Full Stack Java Developer
    <br />
    Web Developer
  </span>
</span>

        </h1>

        <p className="mt-5 text-sm md:text-base text-gray-700 leading-relaxed">
          I design and develop responsive, scalable web applications using
          <span className="font-medium">
            {" "}Java, React, Node.js
          </span>{" "}
          and SQL, with a focus on clean code and user-friendly interfaces.
        </p>

        <a
          href="#projects"
          className="inline-block mt-7 px-7 py-3 rounded-md
                     bg-violet-600 text-white text-sm font-medium
                     hover:bg-blue-700 hover:-translate-y-1
                     transition-all duration-300 shadow-lg"
        >
          View My Work
        </a>
      </div>
    </section>
  )
}
