import { useState, useMemo } from 'react';
import { DATASET } from '../data';
import { INTEREST_CHIPS, CATEGORIES, Category } from '../types';
import type { RecommendedItem } from '../types';
import { recommend } from '../engine';
import RecommendationCard from '../components/RecommendationCard';

export default function RecommendationsPage() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [hasGenerated, setHasGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<RecommendedItem[]>([]);

  /* ── Toggle interest chip ── */
  function toggleInterest(tag: string) {
    setSelectedInterests((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  /* ── Quick Presets ── */
  function applyPreset(tags: string[]) {
    setSelectedInterests(tags);
    triggerRecommend(tags);
  }

  /* ── Generate recommendations ── */
  function triggerRecommend(tags: string[]) {
    if (tags.length === 0) return;
    setIsLoading(true);
    setTimeout(() => {
      const res = recommend(DATASET, tags);
      setResults(res);
      setHasGenerated(true);
      setIsLoading(false);
    }, 350);
  }

  function handleGenerate() {
    triggerRecommend(selectedInterests);
  }

  /* ── Filter results by search + category ── */
  const filtered = useMemo(() => {
    return results.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        q === '' ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [results, activeCategory, searchQuery]);

  return (
    <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Background glow effects */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] rounded-full bg-[#10B981]/12 blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute top-48 right-10 w-96 h-96 rounded-full bg-[#34D399]/15 blur-3xl pointer-events-none animate-float-reverse" />

      {/* Page Header */}
      <div className="mb-8 animate-slide-up">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#A7F3D0] bg-white/90 backdrop-blur-md text-[#047857] text-xs font-semibold mb-3 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          RecoMint ⭐ · 30 / 70 Studio Split Active
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight">RecoMint Recommendation Studio</h1>
        <p className="mt-1.5 text-[#6B7280] text-base">
          Select interest tags in the 30% left panel to compute real-time similarity scores and display matching resources in the 70% right panel.
        </p>
      </div>

      {/* ── TWO-COLUMN LAYOUT (30% Left Sidebar / 70% Right Results Panel) ── */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">

        {/* ── LEFT PANEL (30% Width): Interest Selection Sidebar ── */}
        <aside className="w-full lg:w-[30%] xl:w-[28%] shrink-0">
          <div className="card-glass p-6 space-y-6 lg:sticky lg:top-24 shadow-md border-[#A7F3D0]">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-2">
                <span>🌱</span> Select Your Interests
              </h2>
              {selectedInterests.length > 0 && (
                <button
                  onClick={() => {
                    setSelectedInterests([]);
                    setResults([]);
                    setHasGenerated(false);
                  }}
                  className="text-xs text-rose-500 hover:text-rose-700 font-semibold transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>

            <p className="text-xs text-[#6B7280] leading-relaxed">
              Pick one or more interest tags below to compute deterministic similarity scores.
            </p>

            {/* Interest Chips */}
            <div className="flex flex-wrap gap-2">
              {INTEREST_CHIPS.map((tag) => {
                const sel = selectedInterests.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleInterest(tag)}
                    className={sel ? 'chip-selected' : 'chip-default'}
                  >
                    {sel && <span className="mr-1">✓</span>}
                    {tag}
                  </button>
                );
              })}
            </div>

            {/* Selected count */}
            {selectedInterests.length > 0 && (
              <div className="text-xs text-[#6B7280] font-medium pt-1 border-t border-[#D1FAE5]">
                <span className="text-[#047857] font-bold">{selectedInterests.length}</span> interest
                {selectedInterests.length > 1 ? 's' : ''} selected
              </div>
            )}

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={selectedInterests.length === 0 || isLoading}
              className="w-full btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Computing Matches…
                </>
              ) : (
                '✨ Generate Recommendations'
              )}
            </button>

            {/* Formula hint card */}
            <div className="p-3.5 rounded-xl bg-[#F0FDF4] border border-[#D1FAE5] text-[11px] text-[#4B5563] leading-relaxed shadow-2xs">
              <strong className="text-[#047857] font-semibold">Similarity Formula:</strong> (Matched Tags ÷ Selected Interests) × 100
            </div>
          </div>
        </aside>

        {/* ── RIGHT PANEL (70% Width): Recommendation Results ── */}
        <div className="w-full lg:w-[70%] xl:w-[72%] min-w-0 space-y-6">

          {/* Search & Category Filters */}
          {hasGenerated && (
            <div className="space-y-4 animate-fade-in">
              {/* Search input */}
              <div className="relative">
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search recommendations by title, description, or tags…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-3 rounded-xl bg-white border border-[#D1FAE5] text-[#1F2937] text-sm placeholder-[#9CA3AF] focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-all shadow-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs bg-gray-100 hover:bg-gray-200 rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      activeCategory === cat
                        ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-white shadow-[0_4px_14px_rgba(16,185,129,0.35)]'
                        : 'bg-white border border-[#D1FAE5] text-[#6B7280] hover:border-[#10B981] hover:text-[#047857]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results Area */}
          {!hasGenerated ? (
            /* Initial Empty State with Quick Starter Presets */
            <div className="card-glass p-10 text-center space-y-6 animate-fade-in border-[#D1FAE5]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D1FAE5] to-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-3xl mx-auto shadow-sm">
                🌱
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#1F2937]">Select your interests to generate recommendations</h3>
                <p className="text-[#6B7280] text-sm max-w-md mx-auto leading-relaxed mt-1">
                  Choose topics from the 30% left panel or select a quick starter preset below to calculate instant matches:
                </p>
              </div>

              {/* Quick Presets */}
              <div className="pt-2 border-t border-[#D1FAE5]">
                <span className="text-xs font-bold text-[#047857] uppercase tracking-wider block mb-3">
                  Quick Starter Presets
                </span>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => applyPreset(['Artificial Intelligence', 'Python', 'Machine Learning'])}
                    className="btn-outline text-xs py-2 px-4 flex items-center gap-1.5"
                  >
                    <span>🤖</span> AI & Machine Learning
                  </button>
                  <button
                    onClick={() => applyPreset(['Web Development', 'React', 'JavaScript', 'Full Stack'])}
                    className="btn-outline text-xs py-2 px-4 flex items-center gap-1.5"
                  >
                    <span>🌐</span> Web & React Engineering
                  </button>
                  <button
                    onClick={() => applyPreset(['Cloud Computing', 'DevOps', 'System Design'])}
                    className="btn-outline text-xs py-2 px-4 flex items-center gap-1.5"
                  >
                    <span>☁️</span> Cloud & DevOps
                  </button>
                </div>
              </div>
            </div>
          ) : isLoading ? (
            /* Skeleton Loading Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card-glass h-88 animate-pulse p-4 space-y-4 border-[#D1FAE5] bg-white">
                  <div className="w-full h-44 bg-[#E5E7EB] rounded-xl" />
                  <div className="h-4 bg-[#E5E7EB] rounded w-3/4" />
                  <div className="h-3 bg-[#E5E7EB] rounded w-full" />
                  <div className="h-3 bg-[#E5E7EB] rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            /* No Results State */
            <div className="card-glass p-12 text-center space-y-3 animate-fade-in border-[#D1FAE5]">
              <div className="text-4xl">🔍</div>
              <h3 className="text-base font-bold text-[#1F2937]">No matching recommendations found</h3>
              <p className="text-[#6B7280] text-sm">
                Try clearing your search query or selecting a different category filter.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="btn-outline text-sm px-4 py-2 mt-2"
              >
                Clear Search & Category Filters
              </button>
            </div>
          ) : (
            /* Results Grid on Right Panel */
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <span>
                  Showing <strong className="text-[#1F2937]">{filtered.length}</strong> recommendation{filtered.length !== 1 ? 's' : ''}
                  {activeCategory !== 'All' && (
                    <> in <span className="text-[#047857] font-semibold">{activeCategory}</span></>
                  )}
                </span>
                <span>
                  {results.length} total matches · {selectedInterests.length} interest{selectedInterests.length !== 1 ? 's' : ''} selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((item, idx) => (
                  <RecommendationCard
                    key={item.id}
                    item={item}
                    rank={idx + 1}
                    animationDelay={idx * 60}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
