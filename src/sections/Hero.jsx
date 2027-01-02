import profile from '../data/profile'
import OptimizedImage from '../components/ui/OptimizedImage'

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute right-[12%] top-1/2 -z-10 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-cyan-400/5 blur-[120px]"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">

        {/* Left Content */}
        <div>
          <p className="mb-5 text-lg font-medium text-cyan-400">
            Hi, I'm
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-300 sm:text-3xl">
            {profile.role}
          </h2>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            I build full-stack web applications with a focus on
            backend development, REST APIs, database management,
            and clean, maintainable code.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="rounded-lg bg-cyan-400 px-7 py-3.5 text-center font-semibold text-black transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-7 py-3.5 text-center font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/5"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Developer Card */}
        <div className="flex justify-center">

          {/* Outer Frame */}
          <div className="group relative w-full max-w-[380px]">

            <div className="rounded-[2rem] bg-gradient-to-br from-cyan-400/50 via-cyan-400/10 to-cyan-400/30 p-[2px] shadow-[0_0_45px_rgba(34,211,238,0.10)] transition duration-500 group-hover:shadow-[0_0_55px_rgba(34,211,238,0.16)]">

              <div className="rounded-[calc(2rem-2px)] bg-[#080d12] p-5">

                {/* Inner Frame */}
                <div className="relative flex min-h-[390px] flex-col items-center justify-center rounded-[1.5rem] border border-cyan-400/30 bg-gradient-to-br from-white/[0.025] to-transparent px-3 py-9 shadow-inner">

                  {/* Corner Accents */}
                  <div className="absolute left-0 top-0 h-12 w-12 border-l-2 border-t-2 border-cyan-400" />

                  <div className="absolute right-0 top-0 h-12 w-12 border-r-2 border-t-2 border-cyan-400" />

                  <div className="absolute bottom-0 left-0 h-12 w-12 border-b-2 border-l-2 border-cyan-400" />

                  <div className="absolute bottom-0 right-0 h-12 w-12 border-b-2 border-r-2 border-cyan-400" />

                  {/* Top Label */}
                  <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-[#080d12] px-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400 sm:text-base">
                      Developer
                    </p>
                  </div>

                  {/* Bottom Label */}
                  <div className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 translate-y-1/2 whitespace-nowrap bg-[#080d12] px-4">
                    <p className="text-sm font-medium tracking-wide text-gray-300 sm:text-base">
                      MERN · Backend · DSA
                    </p>
                  </div>

                  {/* Image Glow */}
                  <div className="absolute h-64 w-64 rounded-full bg-cyan-400/10 blur-[65px]" />

                  {/* Profile Image */}
                  <div className="relative z-10 rounded-[1.2rem] bg-gradient-to-br from-cyan-400/70 to-cyan-400/10 p-[2px] shadow-[0_0_30px_rgba(34,211,238,0.12)]">
                    <OptimizedImage
                      src="/images/profile/profile.webp"
                      alt="Shubham Kumar"
                      variant="profile"
                      loading="eager"
                      className="border border-black/40 shadow-xl"
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* Decorative Dots */}
            <span className="absolute -right-2 top-12 h-3.5 w-3.5 rounded-full border border-black bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.7)]" />

            <span className="absolute -bottom-2 left-1/4 h-3.5 w-3.5 rounded-full border border-black bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.7)]" />

          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
