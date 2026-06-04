import { useEffect, useState } from "react";

function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-xl border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent border-transparent"
      }`}
    >

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <div>

          <h1 className="text-2xl md:text-3xl font-black tracking-wide bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-500 bg-clip-text text-transparent">
            LLM Benchmark Arena
          </h1>

        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-300 font-medium">

          <a
            href="#hero"
            className="hover:text-violet-300 transition duration-300"
          >
            Home
          </a>

          <a
            href="#metrics"
            className="hover:text-violet-300 transition duration-300"
          >
            Metrics
          </a>

          <a
            href="#comparison"
            className="hover:text-violet-300 transition duration-300"
          >
            Comparison
          </a>

          <a
            href="#benchmarks"
            className="hover:text-violet-300 transition duration-300"
          >
            Benchmarks
          </a>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;