
import { useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  function toggleTheme() {
    document.documentElement.classList.toggle(
      "dark",
      !darkMode
    );

    setDarkMode(!darkMode);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a
          href="/"
          className="font-heading text-3xl font-extrabold"
        >
          ShankLabs<span className="text-tomato">.</span>
        </a>

        <button
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          aria-pressed={darkMode}
          className="rounded-full border border-border p-3"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <section className="mx-auto flex min-h-[75vh] max-w-7xl flex-col items-start justify-center px-6 py-16">
        <span className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-muted">
          A Digital Ecosystem by Shashank
        </span>

        <h1 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-8xl">
          Turning curiosity into{" "}
          <span className="text-tomato">creation.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Explore innovative projects, discover digital
          resources, and develop new skills. Welcome to
          ShankLabs — a space to build, learn and innovate.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="flex items-center gap-2 rounded-lg bg-tomato px-6 py-4 font-bold text-[#171C17] transition hover:opacity-90"
          >
            Explore Projects
            <ArrowUpRight size={18} />
          </a>

          <a
            href="#about"
            className="rounded-lg border border-border px-6 py-4 font-bold transition hover:bg-sage/20"
          >
            About Me
          </a>
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <h2 className="text-4xl font-bold">
          Featured Projects
        </h2>
        <p className="mt-4 text-muted">
          Our project showcase is coming soon.
        </p>
      </section>

      <section
        id="about"
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <h2 className="text-4xl font-bold">
          About ShankLabs
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          A platform for sharing development projects,
          useful resources and learning experiences.
        </p>
      </section>

      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} ShankLabs.
        Build. Learn. Innovate.
      </footer>
    </main>
  );
}

export default App;
