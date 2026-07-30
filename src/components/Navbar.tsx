import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Recommendations', to: '/recommendations' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-[#D1FAE5] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white font-black text-sm shadow-[0_4px_14px_rgba(16,185,129,0.35)] transition-transform duration-300 group-hover:scale-105">
              🌱
            </div>
            <span className="font-extrabold text-[#1F2937] text-xl tracking-tight">
              Reco<span className="text-[#10B981]">Mint</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden sm:flex items-center gap-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  location.pathname === l.to
                    ? 'bg-[#D1FAE5] text-[#047857] font-bold shadow-xs'
                    : 'text-gray-600 hover:text-[#10B981] hover:bg-[#D1FAE5]/40'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/recommendations"
              className="ml-3 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#10B981] to-[#059669] text-white hover:shadow-[0_6px_20px_rgba(16,185,129,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Launch Studio →
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="sm:hidden p-2 text-gray-600 hover:text-[#10B981] rounded-lg focus:outline-none transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {open && (
          <div className="sm:hidden pb-4 space-y-1.5 border-t border-[#D1FAE5] pt-3 animate-fade-in">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  location.pathname === l.to
                    ? 'bg-[#D1FAE5] text-[#047857] font-bold'
                    : 'text-gray-600 hover:text-[#10B981]'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
