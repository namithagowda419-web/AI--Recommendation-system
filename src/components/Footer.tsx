import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[#D1FAE5] bg-white py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white font-bold text-xs shadow-xs">
              🌱
            </div>
            <span className="text-[#1F2937] font-bold text-base">
              Reco<span className="text-[#10B981]">Mint</span>
            </span>
            <span className="text-gray-400 text-sm ml-2">— AI Recommendation Engine</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link to="/" className="hover:text-[#10B981] transition-colors">Home</Link>
            <Link to="/recommendations" className="hover:text-[#10B981] transition-colors">Recommendations</Link>
          </div>
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} RecoMint · Built with React + Vite + TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
