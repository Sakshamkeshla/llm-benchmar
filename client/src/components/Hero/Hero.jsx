import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-36 md:pt-28 flex items-center justify-center overflow-hidden bg-slate-950"
    >

      {/* Background Glow Effects */}
      <div className="absolute w-[500px] h-[500px] bg-violet-500/20 blur-[120px] rounded-full top-[-120px] left-[-120px]" />

      <div className="absolute w-[450px] h-[450px] bg-indigo-500/20 blur-[120px] rounded-full bottom-[-150px] right-[-100px]" />

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:55px_55px]" />

      {/* Floating Gradient Orb */}
      <div className="absolute top-1/3 left-1/2 w-[300px] h-[300px] bg-purple-500/10 blur-[100px] rounded-full -translate-x-1/2 animate-pulse" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">

        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-violet-400/20 bg-violet-500/10 text-violet-300 text-sm mb-8 backdrop-blur-md"
        >
          Comparative Analysis of Modern Large Language Models
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight"
        >
          Benchmarking{" "}
          <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-500 bg-clip-text text-transparent">
            Intelligence
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-10 text-lg md:text-xl text-slate-400 leading-relaxed max-w-4xl mx-auto"
        >
          Evaluate and compare state-of-the-art large language models across
          reasoning accuracy, mathematical intelligence, code generation,
          truthfulness, latency, and computational efficiency using standardized
          benchmarks including MMLU, GSM8K, HumanEval, and TruthfulQA.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
        >

          <button className="px-8 py-4 rounded-2xl bg-violet-500 hover:bg-violet-400 transition-all duration-300 text-white font-semibold shadow-lg shadow-violet-500/30">
            Start Benchmarking
          </button>

          <button className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 text-slate-200 backdrop-blur-md">
            Explore Metrics
          </button>

        </motion.div>

        {/* Mini Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
            <h2 className="text-3xl font-bold text-violet-300">89.2%</h2>
            <p className="text-slate-400 mt-2 text-sm">MMLU Accuracy</p>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
            <h2 className="text-3xl font-bold text-indigo-300">92.3%</h2>
            <p className="text-slate-400 mt-2 text-sm">GSM8K Reasoning</p>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
            <h2 className="text-3xl font-bold text-purple-300">84.7%</h2>
            <p className="text-slate-400 mt-2 text-sm">HumanEval pass@1</p>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
            <h2 className="text-3xl font-bold text-pink-300">71.4%</h2>
            <p className="text-slate-400 mt-2 text-sm">TruthfulQA Score</p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;