import { motion } from "framer-motion";
import { Crown, Cpu, Zap, Coins } from "lucide-react";

const models = [
  {
    rank: 1,
    name: "GPT-4 Turbo",
    type: "Proprietary",
    score: "89.2%",
    latency: "85ms",
    cost: "$30/M",
    params: "Undisclosed",
    color: "from-yellow-400 to-orange-500",
  },
  {
    rank: 2,
    name: "Gemini 1.5 Pro",
    type: "Proprietary",
    score: "88.7%",
    latency: "78ms",
    cost: "$24/M",
    params: "Undisclosed",
    color: "from-violet-400 to-indigo-500",
  },
  {
    rank: 3,
    name: "Claude 3.5 Sonnet",
    type: "Proprietary",
    score: "88.1%",
    latency: "72ms",
    cost: "$20/M",
    params: "Undisclosed",
    color: "from-pink-400 to-violet-500",
  },
  {
    rank: 4,
    name: "LLaMA-3-70B",
    type: "Open Source",
    score: "83.5%",
    latency: "42ms",
    cost: "$0.50/M",
    params: "70B",
    color: "from-indigo-400 to-purple-500",
  },
  {
    rank: 5,
    name: "Mixtral-8x22B",
    type: "Open Source",
    score: "81.9%",
    latency: "38ms",
    cost: "$0.40/M",
    params: "141B",
    color: "from-fuchsia-400 to-pink-500",
  },
];

function Leaderboard() {
  return (
    <section
      id="benchmarks"
      className="relative py-32 px-6 bg-slate-950 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-violet-500/10 blur-[120px] rounded-full" />

      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-indigo-500/10 blur-[120px] rounded-full" />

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
            Model{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-500 bg-clip-text text-transparent">
              Leaderboard
            </span>
          </h2>

          <p className="mt-6 text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Comparative ranking of state-of-the-art large language models
            based on benchmark accuracy, inference latency, and operational
            efficiency metrics.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="space-y-8">

          {models.map((model, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative group"
            >

              {/* Glow */}
              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${model.color} opacity-0 group-hover:opacity-20 blur-xl transition duration-500`}
              />

              {/* Card */}
              <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

                  {/* Left */}
                  <div className="flex items-center gap-6">

                    {/* Rank */}
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${model.color} flex items-center justify-center shadow-lg`}
                    >
                      <Crown className="text-white" size={34} />
                    </div>

                    {/* Info */}
                    <div>

                      <div className="flex items-center gap-4 flex-wrap">

                        <h3 className="text-2xl font-bold text-white">
                          #{model.rank} {model.name}
                        </h3>

                        <span className="px-3 py-1 rounded-full text-xs bg-white/10 border border-white/10 text-slate-300">
                          {model.type}
                        </span>

                      </div>

                      <p className="mt-3 text-slate-400">
                        Benchmark Accuracy Score:{" "}
                        <span className="text-violet-300 font-semibold">
                          {model.score}
                        </span>
                      </p>

                    </div>

                  </div>

                  {/* Right Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                    {/* Latency */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10 min-w-[140px]">

                      <div className="flex items-center gap-2 text-violet-300">
                        <Zap size={18} />
                        <span className="text-sm">Latency</span>
                      </div>

                      <h4 className="mt-3 text-2xl font-bold text-white">
                        {model.latency}
                      </h4>

                    </div>

                    {/* Cost */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10 min-w-[140px]">

                      <div className="flex items-center gap-2 text-pink-300">
                        <Coins size={18} />
                        <span className="text-sm">Cost</span>
                      </div>

                      <h4 className="mt-3 text-2xl font-bold text-white">
                        {model.cost}
                      </h4>

                    </div>

                    {/* Params */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10 min-w-[140px]">

                      <div className="flex items-center gap-2 text-indigo-300">
                        <Cpu size={18} />
                        <span className="text-sm">Parameters</span>
                      </div>

                      <h4 className="mt-3 text-2xl font-bold text-white">
                        {model.params}
                      </h4>

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Leaderboard;