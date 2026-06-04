import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { motion } from "framer-motion";

const radarData = [
  {
    metric: "MMLU",
    GPT4: 89,
    Gemini: 88,
    Claude: 88,
    LLaMA: 83,
  },
  {
    metric: "GSM8K",
    GPT4: 92,
    Gemini: 91,
    Claude: 90,
    LLaMA: 83,
  },
  {
    metric: "HumanEval",
    GPT4: 84,
    Gemini: 80,
    Claude: 85,
    LLaMA: 76,
  },
  {
    metric: "TruthfulQA",
    GPT4: 65,
    Gemini: 63,
    Claude: 71,
    LLaMA: 58,
  },
];

const barData = [
  {
    model: "GPT-4",
    score: 89.2,
  },
  {
    model: "Gemini",
    score: 88.7,
  },
  {
    model: "Claude",
    score: 88.1,
  },
  {
    model: "LLaMA",
    score: 83.5,
  },
  {
    model: "Mixtral",
    score: 81.9,
  },
];

function Charts() {
  return (
    <section
      id="comparison"
      className="relative py-32 px-6 bg-slate-950 overflow-hidden"
    >

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-violet-500/10 blur-[120px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-indigo-500/10 blur-[120px] rounded-full" />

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
              Comparisons
            </span>
          </h2>

          <p className="mt-6 text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Comparative benchmark analysis of leading proprietary and
            open-source large language models across reasoning, coding,
            truthfulness, and mathematical intelligence tasks.
          </p>

        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
          >

            <h3 className="text-2xl font-bold mb-8 text-white">
              Multi-Dimensional Benchmark Analysis
            </h3>

            <div className="w-full h-[400px]">

              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>

                  <PolarGrid stroke="#475569" />

                  <PolarAngleAxis
                    dataKey="metric"
                    tick={{ fill: "#CBD5E1", fontSize: 14 }}
                  />

                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: "#64748B" }}
                  />

                  <Radar
                    name="GPT-4"
                    dataKey="GPT4"
                    stroke="#A78BFA"
                    fill="#A78BFA"
                    fillOpacity={0.3}
                  />

                  <Radar
                    name="Claude"
                    dataKey="Claude"
                    stroke="#F472B6"
                    fill="#F472B6"
                    fillOpacity={0.2}
                  />

                  <Radar
                    name="LLaMA"
                    dataKey="LLaMA"
                    stroke="#818CF8"
                    fill="#818CF8"
                    fillOpacity={0.2}
                  />

                </RadarChart>
              </ResponsiveContainer>

            </div>

          </motion.div>

          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
          >

            <h3 className="text-2xl font-bold mb-8 text-white">
              MMLU Accuracy Comparison
            </h3>

            <div className="w-full h-[400px]">

              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#334155"
                  />

                  <XAxis
                    dataKey="model"
                    tick={{ fill: "#CBD5E1" }}
                  />

                  <YAxis
                    tick={{ fill: "#CBD5E1" }}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="score"
                    fill="#8B5CF6"
                    radius={[10, 10, 0, 0]}
                  />

                </BarChart>
              </ResponsiveContainer>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Charts;