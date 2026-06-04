import { motion } from "framer-motion";
import {
  Brain,
  Sigma,
  Code2,
  ShieldCheck,
  Zap,
  Coins,
} from "lucide-react";

const metrics = [
  {
    title: "MMLU",
    score: "89.2%",
    description: "General reasoning and knowledge understanding",
    icon: Brain,
    glow: "from-violet-500 to-purple-500",
  },
  {
    title: "GSM8K",
    score: "92.3%",
    description: "Mathematical reasoning and chain-of-thought evaluation",
    icon: Sigma,
    glow: "from-indigo-500 to-violet-500",
  },
  {
    title: "HumanEval",
    score: "84.7%",
    description: "Code generation and functional correctness testing",
    icon: Code2,
    glow: "from-fuchsia-500 to-purple-500",
  },
  {
    title: "TruthfulQA",
    score: "71.4%",
    description: "Truthfulness and hallucination resistance",
    icon: ShieldCheck,
    glow: "from-pink-500 to-violet-500",
  },
  {
    title: "Latency",
    score: "12ms",
    description: "Inference speed and response efficiency",
    icon: Zap,
    glow: "from-purple-500 to-indigo-500",
  },
  {
    title: "Cost Efficiency",
    score: "0.08$",
    description: "Operational cost per million tokens",
    icon: Coins,
    glow: "from-violet-500 to-fuchsia-500",
  },
];

function Metrics() {
  return (
    <section
      id="metrics"
      className="relative py-32 px-6 bg-slate-950 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-[300px] h-[300px] bg-violet-500/10 blur-[120px] rounded-full" />

      <div className="absolute bottom-10 right-10 w-[250px] h-[250px] bg-indigo-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <h2 className="text-4xl md:text-6xl font-black">
            Benchmark{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-500 bg-clip-text text-transparent">
              Metrics
            </span>
          </h2>

          <p className="mt-6 text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Comprehensive evaluation metrics derived from standardized
            benchmarking frameworks used to analyze reasoning capability,
            truthfulness, efficiency, and computational performance of
            state-of-the-art language models.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {metrics.map((metric, index) => {
            const Icon = metric.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="relative group"
              >

                {/* Glow */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${metric.glow} opacity-0 group-hover:opacity-20 blur-xl transition duration-500`}
                />

                {/* Card */}
                <div className="relative h-full p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">

                  {/* Icon */}
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${metric.glow} flex items-center justify-center shadow-lg mb-6`}
                  >
                    <Icon size={30} className="text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white">
                    {metric.title}
                  </h3>

                  {/* Score */}
                  <p className="mt-3 text-4xl font-black bg-gradient-to-r from-violet-300 to-indigo-300 bg-clip-text text-transparent">
                    {metric.score}
                  </p>

                  {/* Description */}
                  <p className="mt-5 text-slate-400 leading-relaxed">
                    {metric.description}
                  </p>

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Metrics;