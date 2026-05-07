import Wordmark from "./Wordmark";

const cols = [
  {
    title: "Platform",
    links: ["Apex Hub", "Founder Mirror", "Agent Gallery", "Spawner", "Integrations"],
  },
  {
    title: "Company",
    links: ["About FF Skis", "Founders Community", "Press", "Careers"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security", "DPA"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-ink-0/60 py-16">
      <div className="container-wide grid grid-cols-2 gap-10 md:grid-cols-5">
        <div className="col-span-2 max-w-sm">
          <Wordmark />
          <p className="mt-4 text-sm text-fog-2 leading-relaxed">
            The managed AI platform built for the founder of FF Rollerskis. Your business, running on AI — 24/7.
          </p>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-fog-3">
            Built in Norway · Trusted by FIS
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="eyebrow mb-4">{c.title}</p>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-fog-2 transition-colors hover:text-fog-1"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-wide mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-fog-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} FF Rollerskis AS — Oslo, Norway</p>
        <p className="font-mono uppercase tracking-[0.18em]">v0.1 · Founding partner build</p>
      </div>
    </footer>
  );
}
