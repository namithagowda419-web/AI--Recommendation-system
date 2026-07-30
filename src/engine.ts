import { Item, RecommendedItem } from './types';

/**
 * Core similarity engine.
 * Score = (matched tags / total selected interests) * 100
 */
export function recommend(
  items: Item[],
  selectedTags: string[],
  minScore = 1
): RecommendedItem[] {
  if (selectedTags.length === 0) return [];

  const results: RecommendedItem[] = [];

  for (const item of items) {
    const matchedTags = selectedTags.filter((tag) =>
      item.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
    );

    const matchScore = Math.round((matchedTags.length / selectedTags.length) * 100);

    if (matchScore >= minScore) {
      const reason = buildReason(item.title, matchedTags);
      results.push({ ...item, matchScore, matchedTags, reason });
    }
  }

  return results
    .sort((a, b) => b.matchScore - a.matchScore || b.rating - a.rating)
    .slice(0, 24);
}

function buildReason(title: string, matched: string[]): string {
  if (matched.length === 0) return `${title} may be relevant to your interests.`;
  if (matched.length === 1)
    return `Recommended because it matches your interest in ${matched[0]}.`;
  const last = matched[matched.length - 1];
  const rest = matched.slice(0, -1).join(', ');
  return `Recommended because it matches your interests in ${rest} and ${last}.`;
}
