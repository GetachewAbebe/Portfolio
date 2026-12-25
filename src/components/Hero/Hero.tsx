import { cvFile } from "../../data/portfolio";

const stats = [
  { value: "11+", label: "Years in AI & software" },
  { value: "5", label: "Roles" },
  { value: "30+", label: "Technologies" },
  { value: "7", label: "Projects" },
];

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-28 pb-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Side */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            <img
              src={`${import.meta.env.BASE_URL}profile.png`}
              alt="Getachew Abebe"
              className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
            />
          </div>
        </div>

        {/* Right Side */}
        <div>
          <p className="text-cyan-400 text-lg mb-4">AI Engineer · Addis Ababa, Ethiopia</p>

          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Building Intelligent Systems
            </span>
            <br />
            for Finance, Fraud Detection, and Enterprise AI.
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl leading-relaxed mb-10">
            AI Engineer specializing in Machine Learning, Data Engineering, MLOps, Generative AI, Fraud
            Analytics, and Intelligent Financial Systems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="px-8 py-4 rounded-xl text-center font-semibold text-slate-950 bg-cyan-500 hover:bg-cyan-400 transition"
            >
              View Projects
            </a>

            <a
              href={cvFile}
              download
              className="px-8 py-4 rounded-xl text-center border border-cyan-500 hover:bg-cyan-500/10 transition"
            >
              Download CV
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl font-bold text-cyan-400">{value}</p>
                <p className="text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
