import { useState } from "react";
import { motion } from "framer-motion";

const mockResponses = [
  {
    model: "GPT-4 Turbo",
    latency: "85ms",
    tokens: "420",
    response:
      "Quantum computing uses qubits that can exist in multiple states simultaneously, enabling complex computations significantly faster than classical systems for specific tasks.",
    color: "from-yellow-400 to-orange-500",
  },
  {
    model: "Gemini 1.5 Pro",
    latency: "78ms",
    tokens: "390",
    response:
      "Quantum computers leverage principles like superposition and entanglement to process information differently from traditional binary computing systems.",
    color: "from-violet-400 to-indigo-500",
  },
  {
    model: "LLaMA-3-70B",
    latency: "42ms",
    tokens: "360",
    response:
      "Quantum computing is a computational paradigm that uses quantum mechanical phenomena to solve certain problems more efficiently than classical computers.",
    color: "from-pink-400 to-fuchsia-500",
  },
];

function PromptArena() {
  const [prompt, setPrompt] = useState("");
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleBenchmark = async () => {

  if (!prompt.trim()) return;

  try {

    setLoading(true);
    setResponses([]);

    const response = await fetch(
      "http://localhost:5000/api/benchmark",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      }
    );

    const data = await response.json();

    setResponses(data);

  } catch (error) {

    console.log(error);

  } finally {

    setLoading(false);
  }
};

  return (
    <section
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
          className="text-center mb-16"
        >

          <h2 className="text-4xl md:text-6xl font-black">
            Prompt{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-500 bg-clip-text text-transparent">
              Arena
            </span>
          </h2>

          <p className="mt-6 text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Interactively compare how different large language models respond
            to identical prompts across reasoning quality, response structure,
            latency, and token efficiency.
          </p>

        </motion.div>

        {/* Input Box */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

          <textarea
            rows="5"
            placeholder="Enter a prompt to benchmark multiple AI models..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full bg-transparent border border-white/10 rounded-2xl p-5 text-slate-200 placeholder:text-slate-500 outline-none resize-none focus:border-violet-400 transition"
          />

          <div className="mt-6 flex justify-center">

            <button
               onClick={handleBenchmark}
                disabled={loading}
                className={`px-8 py-4 rounded-2xl text-white font-semibold shadow-lg transition-all duration-300 ${
                 loading
                    ? "bg-slate-700 cursor-not-allowed"
                : "bg-violet-500 hover:bg-violet-400 shadow-violet-500/30"
            }`}
            >
            {loading ? "Benchmarking Models..." : "Run Benchmark"}
            </button>

          </div>

        </div>

        {/* Response Cards */}
        {loading && (

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col items-center justify-center mt-16"
  >

    {/* Spinner */}
    <div className="w-16 h-16 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />

    <p className="mt-6 text-slate-400 text-lg">
      Benchmarking AI models across reasoning and response quality...
    </p>

  </motion.div>

)}
        {responses.length > 0 && (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">

            {responses.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative group"
              >

                {/* Glow */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-20 blur-xl transition duration-500`}
                />

                {/* Card */}
                <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

                  {/* Model */}
                  <div className="flex items-center justify-between">

                    <h3
                      className={`text-2xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}
                    >
                      {item.model}
                    </h3>

                    <span className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10 text-slate-300">
                      Live
                    </span>

                  </div>

                  {/* Metrics */}
                  <div className="flex gap-4 mt-6 flex-wrap">

                    <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300">
                      ⚡ {item.latency}
                    </div>

                    <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300">
                      🧠 {item.tokens} tokens
                    </div>

                  </div>

                  {/* Response */}
                    <h4 className="mt-8 text-sm uppercase tracking-wider text-slate-500">
                     Generated Response
                    </h4>

                  <p className="mt-8 text-slate-300 leading-relaxed break-words whitespace-pre-wrap">
                    {item.response}
                  </p>

                  {/* Evaluation Metrics */}
<div className="mt-8 space-y-4">

  {/* Reasoning */}
  <div>
    <div className="flex justify-between text-sm mb-2">
      <span className="text-slate-400">Reasoning</span>
      <span className="text-violet-300 font-semibold">
        {item.reasoning}
      </span>
    </div>

    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-violet-400 to-indigo-500"
        style={{ width: `${item.reasoning}%` }}
      />
    </div>
  </div>

  {/* Truthfulness */}
  <div>
    <div className="flex justify-between text-sm mb-2">
      <span className="text-slate-400">Truthfulness</span>
      <span className="text-pink-300 font-semibold">
        {item.truthfulness}
      </span>
    </div>

    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-pink-400 to-violet-500"
        style={{ width: `${item.truthfulness}%` }}
      />
    </div>
  </div>

  {/* Efficiency */}
  <div>
    <div className="flex justify-between text-sm mb-2">
      <span className="text-slate-400">Efficiency</span>
      <span className="text-indigo-300 font-semibold">
        {item.efficiency}
      </span>
    </div>

    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-purple-500"
        style={{ width: `${item.efficiency}%` }}
      />
    </div>
  </div>

</div>

{/* Overall Score */}
<div className="mt-8 p-5 rounded-2xl border border-white/10 bg-white/5">

  <div className="flex items-center justify-between">

    <span className="text-slate-400">
      Overall Benchmark Score
    </span>

    <span className="text-3xl font-black bg-gradient-to-r from-violet-300 to-indigo-300 bg-clip-text text-transparent">
      {item.overall}
    </span>

  </div>

</div>

                </div>

              </motion.div>

            ))}

          </div>

        )}

      </div>
    </section>
  );
}

export default PromptArena;