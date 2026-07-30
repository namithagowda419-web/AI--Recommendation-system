import { Item, RecommendedItem } from './types';

/**
 * Enhanced similarity engine.
 * Exact Tag Match Score = (matched tags / total selected interests) * 100
 * Related Domain Fallback = Baseline score (25-35%) so no category is ever blank.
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

    let matchScore = 0;
    if (matchedTags.length > 0) {
      matchScore = Math.round((matchedTags.length / selectedTags.length) * 100);
    } else {
      // Related domain fallback to ensure zero blank categories
      const isRelated = item.tags.some((t) =>
        selectedTags.some((st) => areRelatedDomains(t, st))
      );
      if (isRelated) {
        matchScore = Math.max(25, Math.round(35 / selectedTags.length));
      } else {
        matchScore = 20; // Baseline general fallback
      }
    }

    if (matchScore >= minScore) {
      const reason = buildReason(item.title, item.category, matchedTags, selectedTags);
      results.push({ ...item, matchScore, matchedTags, reason });
    }
  }

  return results
    .sort((a, b) => b.matchScore - a.matchScore || b.rating - a.rating)
    .slice(0, 48);
}

function areRelatedDomains(tag1: string, tag2: string): boolean {
  const t1 = tag1.toLowerCase();
  const t2 = tag2.toLowerCase();
  if (t1 === t2) return true;

  const aiGroup = ['artificial intelligence', 'machine learning', 'deep learning', 'nlp', 'computer vision', 'data science', 'python'];
  const webGroup = ['web development', 'javascript', 'react', 'full stack', 'devops', 'mobile dev', 'system design'];
  const cloudGroup = ['cloud computing', 'devops', 'cyber security', 'system design', 'java', 'blockchain'];

  if (aiGroup.includes(t1) && aiGroup.includes(t2)) return true;
  if (webGroup.includes(t1) && webGroup.includes(t2)) return true;
  if (cloudGroup.includes(t1) && cloudGroup.includes(t2)) return true;

  return false;
}

function buildReason(title: string, category: string, matched: string[], selected: string[]): string {
  if (matched.length === 1) {
    return `Recommended because it matches your interest in ${matched[0]}.`;
  }
  if (matched.length > 1) {
    const last = matched[matched.length - 1];
    const rest = matched.slice(0, -1).join(', ');
    return `Recommended because it matches your interests in ${rest} and ${last}.`;
  }
  return `Relevant resource in ${category} related to your interest in ${selected.join(', ')}.`;
}
