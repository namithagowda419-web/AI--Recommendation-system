import { RecommendedItem } from '../types';

interface Props {
  item: RecommendedItem;
  rank: number;
  animationDelay?: number;
}

export default function RecommendationCard({ item, rank, animationDelay = 0 }: Props) {
  const getButtonText = (cat: string) => {
    switch (cat) {
      case 'YouTube':
        return 'Open Video';
      case 'Courses':
        return 'Open Course';
      case 'Tools':
        return 'Open Tool';
      case 'Repositories':
        return 'Open Repository';
      case 'Documentation':
        return 'Open Docs';
      case 'Practice':
        return 'Open Platform';
      default:
        return 'Open Resource';
    }
  };

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ animationDelay: `${animationDelay}ms` }}
      className="group card-3d overflow-hidden flex flex-col animate-slide-up cursor-pointer no-underline opacity-0"
    >
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=250&fit=crop';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Rank badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-white/95 text-[#047857] border border-[#A7F3D0] shadow-sm backdrop-blur-sm">
            #{rank} Top Match
          </span>
        </div>

        {/* Match score badge */}
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-gradient-to-r from-[#10B981] to-[#059669] text-white shadow-[0_4px_16px_rgba(16,185,129,0.4)] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            {item.matchScore}% Match
          </span>
        </div>

        {/* Category + Title overlay */}
        <div className="absolute bottom-3 left-3.5 right-3.5">
          <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-[#D1FAE5]/95 text-[#047857] border border-[#A7F3D0] mb-1.5 shadow-sm">
            {item.category}
          </span>
          <h3 className="text-base font-bold text-[#FFFFFF] leading-tight line-clamp-1 drop-shadow-md group-hover:text-[#A7F3D0] transition-colors">
            {item.title}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1 gap-3.5">
        {/* Description */}
        <p className="text-xs text-[#6B7280] line-clamp-2 leading-relaxed">{item.description}</p>

        {/* Matched interests section */}
        {item.matchedTags.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider flex items-center gap-1">
              <span>🎯</span> Matched Interests
            </span>
            <div className="flex flex-wrap gap-1.5">
              {item.matchedTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-lg text-[10px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] flex items-center gap-1 shadow-2xs"
                >
                  <span className="text-[#10B981] font-bold">✓</span> {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Why this recommendation? section */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-[#F0FDF4] to-[#ECFDF5] border border-[#D1FAE5] relative">
          <div className="text-[10px] font-extrabold text-[#047857] uppercase tracking-wider mb-1 flex items-center gap-1">
            <span>🤖</span> Why this recommendation?
          </div>
          <p className="text-[11px] text-[#374151] italic leading-relaxed">
            "{item.reason}"
          </p>
        </div>

        {/* Meta info row */}
        <div className="flex items-center justify-between text-[11px] text-[#6B7280] pt-2 border-t border-[#E5E7EB]">
          <span className="flex items-center gap-1">
            <span className="text-amber-500 font-bold">★</span>
            <span className="text-[#374151] font-semibold">{item.rating}</span>
          </span>
          <span className="text-[#047857] font-semibold bg-[#ECFDF5] px-2 py-0.5 rounded-md border border-[#A7F3D0]">
            {item.difficulty}
          </span>
          <span>{item.duration}</span>
          <span className="text-[#6B7280] font-medium">{item.provider}</span>
        </div>

        {/* Open resource CTA */}
        <div className="mt-auto pt-1">
          <div className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-[#10B981] via-[#059669] to-[#047857] text-white text-xs font-semibold shadow-sm group-hover:shadow-[0_6px_20px_rgba(16,185,129,0.35)] transition-all duration-300">
            {getButtonText(item.category)}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </div>
        </div>
      </div>
    </a>
  );
}
