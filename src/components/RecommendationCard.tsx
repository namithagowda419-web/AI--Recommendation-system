import { RecommendedItem } from '../types';

interface Props {
  item: RecommendedItem;
  rank: number;
  animationDelay?: number;
}

export default function RecommendationCard({ item, rank, animationDelay = 0 }: Props) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ animationDelay: `${animationDelay}ms` }}
      className="group card overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_-8px_rgba(16,185,129,0.25)] hover:border-[#34D399] animate-slide-up cursor-pointer no-underline opacity-0"
    >
      {/* Image Header */}
      <div className="relative h-44 overflow-hidden bg-gray-100">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=250&fit=crop';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Rank badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-white/95 text-[#047857] border border-[#A7F3D0] shadow-sm">
            #{rank}
          </span>
        </div>

        {/* Match score badge */}
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-gradient-to-r from-[#10B981] to-[#059669] text-white shadow-[0_4px_12px_rgba(16,185,129,0.3)]">
            {item.matchScore}% Match
          </span>
        </div>

        {/* Category + Title overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/90 text-[#047857] border border-[#A7F3D0] mb-1">
            {item.category}
          </span>
          <h3 className="text-sm font-bold text-white leading-tight line-clamp-1 drop-shadow-sm">{item.title}</h3>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* Description */}
        <p className="text-xs text-[#6B7280] line-clamp-2 leading-relaxed">{item.description}</p>

        {/* Matched interests */}
        {item.matchedTags.length > 0 && (
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider">Matched Interests</span>
            <div className="flex flex-wrap gap-1">
              {item.matchedTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#D1FAE5] text-[#047857] border border-[#A7F3D0] flex items-center gap-1"
                >
                  <span className="text-[#10B981]">✓</span> {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Reason */}
        <div className="p-3 rounded-xl bg-[#F0FDF4] border border-[#D1FAE5]">
          <p className="text-[11px] text-[#374151] italic leading-relaxed">"{item.reason}"</p>
        </div>

        {/* Meta info row */}
        <div className="flex items-center justify-between text-[11px] text-[#6B7280] pt-1 border-t border-[#E5E7EB]">
          <span className="flex items-center gap-1">
            <span className="text-amber-500">★</span>
            <span className="text-[#374151] font-medium">{item.rating}</span>
          </span>
          <span className="text-[#047857] font-medium">{item.difficulty}</span>
          <span>{item.duration}</span>
          <span className="text-[#6B7280]">{item.provider}</span>
        </div>

        {/* Open resource CTA */}
        <div className="mt-auto pt-1">
          <div className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] text-white text-xs font-semibold opacity-90 group-hover:opacity-100 group-hover:shadow-[0_4px_12px_rgba(16,185,129,0.3)] transition-all duration-200">
            Open {item.category === 'YouTube' ? 'Video' : item.category === 'Courses' ? 'Course' : 'Resource'} →
          </div>
        </div>
      </div>
    </a>
  );
}
