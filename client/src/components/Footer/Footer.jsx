import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-white/10 bg-slate-950 overflow-hidden">

      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-violet-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >

          {/* Logo */}
          <h2 className="text-3xl font-black bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-500 bg-clip-text text-transparent">
            LLM Benchmark Arena
          </h2>

          {/* Description */}
          <p className="mt-6 text-slate-400 max-w-3xl mx-auto leading-relaxed">
            An interactive research-oriented platform for benchmarking and
            comparing modern large language models across reasoning,
            truthfulness, efficiency, and computational performance metrics.
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-white/10 my-10" />

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">

            <p>
              © 2026 LLM Benchmark Arena
            </p>

            <p>
              Research Project • Comparative Evaluation of Modern LLMs
            </p>

          </div>

        </motion.div>

      </div>
    </footer>
  );
}

export default Footer;