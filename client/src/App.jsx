import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Metrics from "./components/Metrics/Metrics";
import Charts from "./components/Charts/Charts";
import Leaderboard from "./components/Comparison/Leaderboard";
import PromptArena from "./components/Comparison/PromptArena";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="bg-slate-950 text-white overflow-hidden">
      <Navbar />
      <Hero />
      <Metrics />
      <Charts />
      <Leaderboard />
      <PromptArena />
      <Footer />
    </div>
  );
}

export default App;