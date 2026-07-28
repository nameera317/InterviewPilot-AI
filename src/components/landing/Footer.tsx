import { Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row">
        <div className="max-w-sm">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-accent-glow to-accent-blue grid place-items-center">
              <div className="h-2 w-2 rounded-full bg-ink-950" />
            </div>
            <span className="text-sm font-semibold tracking-tight">InterviewPilot AI</span>
          </div>
          <p className="mt-4 text-sm text-ink-300">
            Master every interview before it happens. An AI interview operating system powered by NOVA.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-3">
          <div className="text-ink-300">Product</div>
          <a href="#features" className="text-ink-100 hover:text-accent-glow">Features</a>
          <a href="#" className="text-ink-100 hover:text-accent-glow">Pricing</a>
          <div className="mt-2 text-ink-300">Company</div>
          <a href="#" className="text-ink-100 hover:text-accent-glow">About</a>
          <a href="#" className="text-ink-100 hover:text-accent-glow">Careers</a>
        </div>
        <div className="flex gap-3">
          {[Github, Twitter, Linkedin].map((Icon, i) => (
            <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-ink-200 transition-colors hover:text-accent-glow">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/[0.04] pt-6 text-xs text-ink-300">
        © {new Date().getFullYear()} InterviewPilot AI. A portfolio concept by NOVA.
      </div>
    </footer>
  );
}
