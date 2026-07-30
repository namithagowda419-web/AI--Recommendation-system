import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🎯',
      title: 'Similarity Matching',
      desc: 'Select your preferred topics and our engine matches them against our curated local dataset in real time.',
    },
    {
      icon: '📊',
      title: 'Transparent Match Scores',
      desc: 'Every recommendation displays a 0-100% similarity score with a detailed explanation of why it matches.',
    },
    {
      icon: '🚀',
      title: 'Rich Local Dataset',
      desc: 'Top YouTube videos, courses, books, articles, repos, docs, practice platforms, internships, and hackathons.',
    },
    {
      icon: '⚡',
      title: 'Instant Local Results',
      desc: 'Calculated instantly on the client side with zero API latency, zero backend delays, and 100% privacy.',
    },
  ];

  const stats = [
    { value: '30+', label: 'Curated Items' },
    { value: '11', label: 'Categories' },
    { value: '18', label: 'Interest Tags' },
    { value: '100%', label: 'Deterministic AI' },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ── CINEMATIC AMBIENT GLOWS & FLOATING PARTICLES ── */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full bg-gradient-to-br from-[#10B981]/20 via-[#34D399]/15 to-[#D1FAE5]/30 blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute top-48 right-10 w-96 h-96 rounded-full bg-[#34D399]/20 blur-3xl pointer-events-none animate-float-reverse" />
      <div className="absolute bottom-24 left-10 w-[500px] h-[500px] rounded-full bg-[#10B981]/15 blur-3xl pointer-events-none animate-float-slow" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(#10B98118 1px, transparent 1px), linear-gradient(to right, #10B98118 1px, transparent 1px)',
          backgroundSize: '4rem 4rem',
        }}
      />

      {/* ── HERO SECTION ── */}
      <section className="relative py-24 sm:py-32">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#A7F3D0] bg-white/90 backdrop-blur-md text-[#047857] text-xs font-semibold mb-8 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            RecoMint ⭐ · Project 3 AI Recommendation Engine
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#1F2937] leading-[1.12] mb-8">
            Smart Tech Resource
            <span className="block bg-gradient-to-r from-[#10B981] via-[#059669] to-[#34D399] bg-clip-text text-transparent drop-shadow-xs">
              Recommendation Engine
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-[#4B5563] max-w-2xl mx-auto mb-10 leading-relaxed">
            Select your technical interests to find tailored courses, videos, repos, documentation, practice platforms, internships, and hackathons using similarity logic.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/recommendations')}
              className="btn-primary text-base px-9 py-4 w-full sm:w-auto flex items-center justify-center gap-2 group"
            >
              <span>Launch RecoMint</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
            <button
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline text-base px-9 py-4 w-full sm:w-auto"
            >
              Explore Features
            </button>
          </div>

          {/* Stats Grid */}
          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="card-glass p-6 text-center border-[#A7F3D0] hover:border-[#10B981] transition-all">
                <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#10B981] to-[#059669] bg-clip-text text-transparent">
                  {s.value}
                </div>
                <div className="text-xs text-[#6B7280] mt-1.5 font-medium uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section id="features" className="relative py-24 border-t border-[#D1FAE5] bg-white/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-[#047857] bg-[#D1FAE5] px-4 py-1.5 rounded-full border border-[#A7F3D0] uppercase tracking-widest">
              RecoMint Engine
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight">
              Designed for Speed & Explainable Recommendations
            </h2>
            <p className="mt-3 text-[#6B7280] max-w-xl mx-auto text-sm">
              Discover why thousands use our tag-similarity engine for transparent AI resource discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="card-3d p-7 flex flex-col gap-4 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D1FAE5] to-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-3xl transition-transform duration-300 group-hover:scale-110 shadow-xs">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1F2937]">{f.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIMILARITY MATH CALLOUT ── */}
      <section className="relative py-20 border-t border-[#D1FAE5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-glass p-10 sm:p-14 border-[#A7F3D0] bg-gradient-to-br from-white via-[#F0FDF4] to-[#D1FAE5]/30 text-center space-y-6 shadow-xl">
            <span className="text-xs font-bold text-[#047857] bg-[#D1FAE5] px-4 py-1.5 rounded-full border border-[#A7F3D0] uppercase tracking-widest inline-block">
              Similarity Logic
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1F2937]">How Similarity Score Is Computed</h2>
            <div className="inline-block px-8 py-5 rounded-2xl bg-white border border-[#A7F3D0] font-mono text-[#047857] text-base sm:text-xl shadow-sm">
              Match % = (Matched Tags ÷ Total Selected Interests) × 100
            </div>
            <p className="text-[#6B7280] text-sm max-w-lg mx-auto leading-relaxed">
              If you select 4 topics and a course matches 3 of them, it scores{' '}
              <span className="text-[#047857] font-bold">75% Match</span> and provides an explicit explanation of matched interests.
            </p>
            <div>
              <button
                onClick={() => navigate('/recommendations')}
                className="btn-primary inline-block px-8 py-3.5"
              >
                Launch RecoMint Engine →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
