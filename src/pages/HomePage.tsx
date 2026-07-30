import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🎯',
      title: 'Interest-Based Matching',
      desc: 'Select your topics of interest and our similarity engine instantly finds the best-matching resources.',
    },
    {
      icon: '📊',
      title: 'Transparent Match Scores',
      desc: 'Every recommendation shows its match percentage and exactly which of your interests it matches.',
    },
    {
      icon: '🚀',
      title: '50 Curated Resources',
      desc: 'Courses, books, movies, tools, articles, YouTube channels, internships, and hackathons all in one place.',
    },
    {
      icon: '⚡',
      title: 'Instant Results',
      desc: 'Pure client-side similarity calculation — no backend, no API, no waiting. Results in milliseconds.',
    },
  ];

  const stats = [
    { value: '50', label: 'Curated Items' },
    { value: '8', label: 'Categories' },
    { value: '15', label: 'Interest Tags' },
    { value: '100%', label: 'Client-Side' },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ── FLOATING BACKGROUND SHAPES & BLOBS ── */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#10B981]/15 to-[#34D399]/20 blur-3xl pointer-events-none animate-float" />
      <div className="absolute top-40 right-5 w-72 h-72 rounded-full bg-[#D1FAE5]/60 blur-2xl pointer-events-none animate-float-reverse" />
      <div className="absolute bottom-32 left-5 w-80 h-80 rounded-full bg-[#10B981]/10 blur-3xl pointer-events-none animate-float" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(#10B98115 1px, transparent 1px), linear-gradient(to right, #10B98115 1px, transparent 1px)',
          backgroundSize: '3.5rem 3.5rem',
        }}
      />

      {/* ── HERO SECTION ── */}
      <section className="relative py-20 sm:py-28">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#A7F3D0] bg-white/80 backdrop-blur-md text-[#047857] text-xs font-semibold mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            Project 3 · Mint Green AI Engine · 100% Local
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1F2937] leading-[1.15] mb-6">
            AI Recommendation
            <span className="block bg-gradient-to-r from-[#10B981] via-[#059669] to-[#34D399] bg-clip-text text-transparent">
              System
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-[#4B5563] max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover tailored courses, tools, books, videos, and career opportunities aligned with your precise technical interests.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/recommendations')}
              className="btn-primary text-base px-8 py-3.5 w-full sm:w-auto flex items-center justify-center gap-2"
            >
              Get Started →
            </button>
            <button
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline text-base px-8 py-3.5 w-full sm:w-auto"
            >
              Explore Features
            </button>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="card p-5 text-center border-[#D1FAE5]">
                <div className="text-3xl font-extrabold bg-gradient-to-r from-[#10B981] to-[#059669] bg-clip-text text-transparent">
                  {s.value}
                </div>
                <div className="text-xs text-[#6B7280] mt-1 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section id="features" className="relative py-20 border-t border-[#D1FAE5] bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#047857] bg-[#D1FAE5] px-3.5 py-1 rounded-full border border-[#A7F3D0] uppercase tracking-widest">
              How It Works
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight">
              Built for Speed & Transparency
            </h2>
            <p className="mt-3 text-[#6B7280] max-w-xl mx-auto text-sm">
              Every recommendation is powered by deterministic tag-similarity matching — instant, zero latency, and fully explainable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="card p-6 flex flex-col gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D1FAE5] flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110">
                  {f.icon}
                </div>
                <h3 className="text-base font-bold text-[#1F2937]">{f.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORMULA CALLOUT ── */}
      <section className="relative py-16 border-t border-[#D1FAE5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card p-8 sm:p-12 border-[#A7F3D0] bg-gradient-to-br from-white via-[#F0FDF4] to-[#D1FAE5]/40 text-center space-y-5 shadow-lg">
            <span className="text-xs font-bold text-[#047857] bg-[#D1FAE5] px-3.5 py-1 rounded-full border border-[#A7F3D0] uppercase tracking-widest inline-block">
              Similarity Logic
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1F2937]">How Match % Is Calculated</h2>
            <div className="inline-block px-8 py-5 rounded-2xl bg-white border border-[#A7F3D0] font-mono text-[#047857] text-base sm:text-xl shadow-sm">
              Match % = (Matched Tags ÷ Total Selected Interests) × 100
            </div>
            <p className="text-[#6B7280] text-sm max-w-lg mx-auto leading-relaxed">
              For instance, if you select 4 interests and a resource matches 3 of them, it scores{' '}
              <span className="text-[#047857] font-semibold">75% Match</span>. Transparent, accurate, and predictable.
            </p>
            <div>
              <button
                onClick={() => navigate('/recommendations')}
                className="btn-primary inline-block mt-2"
              >
                Try Recommendation Engine →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
