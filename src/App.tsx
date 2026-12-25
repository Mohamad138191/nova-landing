import React, { useState, useEffect } from 'react';
import fa from '../public/locales/fa.json';

/* ---------- Helpers ---------- */
const useDarkMode = () => {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const saved = localStorage.getItem('nova-theme');
    if (saved) setDark(saved === 'dark');
  }, []);
  useEffect(() => {
    localStorage.setItem('nova-theme', dark ? 'dark' : 'light');
    document.body.classList.toggle('light-mode', !dark);
    document.body.classList.toggle('dark-mode', dark);
  }, [dark]);
  return [dark, setDark] as const;
};

const useScrollReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

/* ---------- Data ---------- */
const features = fa.features;
const stats = fa.stats;
const plans = fa.plans;
const testimonials = fa.testimonials;
const faqs = fa.faqs;

/* ---------- Components ---------- */
const Header: React.FC<{ dark: boolean; toggle: () => void }> = ({ dark, toggle }) => (
  <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[var(--bg)]/80 border-b border-[var(--border)]">
    <div className="container mx-auto px-6 py-4 flex items-center justify-between">
      <a href="#" className="flex items-center gap-2 font-bold text-xl">
        <span className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-[var(--bg)] font-black">
          N
        </span>
        NOVA
      </a>
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#features" className="hover:text-[var(--accent)] transition-colors">
          {fa.nav.features}
        </a>
        <a href="#benefits" className="hover:text-[var(--accent)] transition-colors">
          {fa.nav.benefits}
        </a>
        <a href="#pricing" className="hover:text-[var(--accent)] transition-colors">
          {fa.nav.pricing}
        </a>
        <a href="#testimonials" className="hover:text-[var(--accent)] transition-colors">
          {fa.nav.testimonials}
        </a>
        <a href="#faq" className="hover:text-[var(--accent)] transition-colors">
          {fa.nav.faq}
        </a>
      </nav>
      <div className="flex items-center gap-4">
        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center hover:border-[var(--accent)] transition-colors"
        >
          {dark ? '🌙' : '☀️'}
        </button>
        <button className="hidden md:inline-block btn btn-accent text-sm">{fa.nav.getStarted}</button>
      </div>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
    {/* Background shapes */}
    <div className="hero-shape w-96 h-96 top-10 left-10 bg-[var(--accent)]"></div>
    <div className="hero-shape w-72 h-72 bottom-20 right-20 bg-purple-500"></div>
    <div className="hero-shape w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500"></div>

    <div className="container mx-auto px-6 text-center relative z-10">
      <div className="reveal opacity-0 translate-y-8 transition-all duration-700">
        <span className="inline-block px-4 py-1 rounded-full bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--accent)] mb-6">
          {fa.hero.badge}
        </span>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          {fa.hero.title}
        </h1>
        <p className="text-lg md:text-xl text-[var(--muted)] max-w-2xl mx-auto mb-8">
          {fa.hero.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn btn-accent">{fa.hero.startFreeTrial}</button>
          <button className="btn btn-outline">{fa.hero.watchDemo}</button>
        </div>
      </div>

      {/* Visual element */}
      <div className="mt-16 reveal opacity-0 translate-y-8 transition-all duration-700 delay-200">
        <div className="relative mx-auto w-full max-w-4xl">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="h-64 md:h-80 rounded-lg bg-gradient-to-br from-[var(--accent)]/10 to-purple-500/10 flex items-center justify-center">
              <svg
                viewBox="0 0 200 200"
                className="w-32 h-32 text-[var(--accent)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="100" cy="100" r="80" />
                <path d="M100 20 L100 180 M20 100 L180 100" />
                <circle cx="100" cy="100" r="40" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Features: React.FC = () => (
  <section id="features" className="section">
    <div className="container">
      <div className="text-center mb-12 reveal opacity-0 translate-y-8 transition-all duration-700">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{fa.featuresSection.title}</h2>
        <p className="text-[var(--muted)] max-w-xl mx-auto">
          {fa.featuresSection.subtitle}
        </p>
      </div>
      <div className="grid">
        {features.map((f, i) => (
          <div
            key={i}
            className="card reveal opacity-0 translate-y-8 transition-all duration-700"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="text-3xl mb-4">{['⚡','🔒','📊','🔗','🧠','🌍'][i]}</div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-[var(--muted)]">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Benefits: React.FC = () => (
  <section id="benefits" className="section bg-[var(--card)]">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="reveal opacity-0 translate-x-[-2rem] transition-all duration-700">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{fa.benefitsSection.title}</h2>
          <p className="text-[var(--muted)] mb-6">
            {fa.benefitsSection.subtitle}
          </p>
          <ul className="space-y-4">
            {fa.benefits.map((b, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center text-sm">
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal opacity-0 translate-x-[2rem] transition-all duration-700">
          <div className="relative">
            <div className="w-full h-80 rounded-2xl bg-gradient-to-br from-[var(--accent)]/20 to-purple-500/20 border border-[var(--border)] flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="w-40 h-40 text-[var(--accent)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="10" y="10" width="100" height="100" rx="20" />
                <path d="M40 60 L60 80 L80 40" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Stats: React.FC = () => (
  <section className="section">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <div key={i} className="reveal opacity-0 translate-y-8 transition-all duration-700" style={{ transitionDelay: `${i * 100}ms` }}>
            <div className="stat-number">{s.value}</div>
            <div className="text-[var(--muted)] mt-2">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing: React.FC = () => (
  <section id="pricing" className="section bg-[var(--card)]">
    <div className="container">
      <div className="text-center mb-12 reveal opacity-0 translate-y-8 transition-all duration-700">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{fa.pricingSection.title}</h2>
        <p className="text-[var(--muted)] max-w-xl mx-auto">
          {fa.pricingSection.subtitle}
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((p, i) => (
          <div
            key={i}
            className={`card reveal opacity-0 translate-y-8 transition-all duration-700 ${
              p.highlighted ? 'ring-2 ring-[var(--accent)] scale-105' : ''
            }`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
            <div className="mb-4">
              <span className="text-4xl font-bold">{p.price}</span>
              <span className="text-[var(--muted)] text-sm ml-2">/{p.period}</span>
            </div>
            <ul className="space-y-3 mb-6">
              {p.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-sm">
                  <span className="text-[var(--accent)]">✓</span> {f}
                </li>
              ))}
            </ul>
            <button className={`w-full ${p.highlighted ? 'btn btn-accent' : 'btn btn-outline'}`}>
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials: React.FC = () => (
  <section id="testimonials" className="section">
    <div className="container">
      <div className="text-center mb-12 reveal opacity-0 translate-y-8 transition-all duration-700">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{fa.testimonialsSection.title}</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="card reveal opacity-0 translate-y-8 transition-all duration-700"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <p className="text-[var(--muted)] mb-6 italic">“{t.quote}”</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center font-bold">
                {['SC','MR','AP'][i]}
              </div>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-[var(--muted)]">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Faq: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="section bg-[var(--card)]">
      <div className="container max-w-3xl">
        <div className="text-center mb-12 reveal opacity-0 translate-y-8 transition-all duration-700">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{fa.faqSection.title}</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="card reveal opacity-0 translate-y-8 transition-all duration-700 cursor-pointer"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">{f.q}</h3>
                <span className="text-[var(--accent)]">{open === i ? '−' : '+'}</span>
              </div>
              {open === i && <p className="mt-4 text-[var(--muted)]">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => (
  <footer className="border-t border-[var(--border)] py-12">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 font-bold text-xl mb-4">
            <span className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-[var(--bg)] font-black">
              N
            </span>
            NOVA
          </div>
          <p className="text-[var(--muted)] text-sm">
            {fa.footer.description}
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">{fa.footer.product}</h4>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><a href="#features" className="hover:text-[var(--accent)]">{fa.footer.features}</a></li>
            <li><a href="#pricing" className="hover:text-[var(--accent)]">{fa.footer.pricing}</a></li>
            <li><a href="#benefits" className="hover:text-[var(--accent)]">{fa.footer.benefits}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">{fa.footer.company}</h4>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><a href="#" className="hover:text-[var(--accent)]">{fa.footer.about}</a></li>
            <li><a href="#" className="hover:text-[var(--accent)]">{fa.footer.blog}</a></li>
            <li><a href="#" className="hover:text-[var(--accent)]">{fa.footer.careers}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">{fa.footer.legal}</h4>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><a href="#" className="hover:text-[var(--accent)]">{fa.footer.privacy}</a></li>
            <li><a href="#" className="hover:text-[var(--accent)]">{fa.footer.terms}</a></li>
            <li><a href="#" className="hover:text-[var(--accent)]">{fa.footer.security}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)] pt-8 text-center text-sm text-[var(--muted)]">
        {fa.footer.copyright.replace('{year}', String(new Date().getFullYear()))}
      </div>
    </div>
  </footer>
);

/* ---------- App ---------- */
const App: React.FC = () => {
  const [dark, setDark] = useDarkMode();
  useScrollReveal();

  const toggleTheme = () => setDark(!dark);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]" dir="rtl">
      <Header dark={dark} toggle={toggleTheme} />
      <main>
        <Hero />
        <Features />
        <Benefits />
        <Stats />
        <Pricing />
        <Testimonials />
        <Faq />
      <section id="expansion" className="section bg-[var(--card)]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-1 gap-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">{fa.howItWorks.title}</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {fa.howItWorks.steps.map((s, i) => (
                  <div key={i} className="p-4 border rounded">
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="text-[var(--muted)] mt-2">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">{fa.useCases.title}</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {fa.useCases.items.map((u, i) => (
                  <div key={i} className="p-4 border rounded">
                    <h3 className="font-semibold">{u.title}</h3>
                    <p className="text-[var(--muted)] mt-2">{u.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">{fa.productCapabilities.title}</h2>
              <ul className="list-disc list-inside space-y-2">
                {fa.productCapabilities.features.map((f) => (
                  <li key={f} className="text-[var(--muted)]">{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;