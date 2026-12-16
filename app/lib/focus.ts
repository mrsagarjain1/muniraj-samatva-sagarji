export const topicTags: Record<string, string[]> = {
  "Karma & Tatva": ["Karma", "Tatva", "Scripture", "Dravya"],
  "Dravya Sangrah": ["Dravya", "Scripture"],
  "Youth & Modern Life": ["Youth", "Workshop", "Q&A"],
  "Bhakti & Stotra": ["Bhakti", "Stotra", "Aarti", "Pooja"],
  "Meditation & Samatva": ["Meditation", "Samatva", "Chaturmas"],
  "Acharya Lineage": ["Acharya", "Sangh", "Diksha"],
  "Jain Conduct": ["Aahar", "Shravakachar", "Ahimsa"],
};

export function canFollowTopic(topic: string): boolean {
  return topic in topicTags;
}

export function matchesTopic(activeTopic: string | null, itemTags: string[]): boolean {
  if (!activeTopic) return true;
  const accepted = topicTags[activeTopic] ?? [activeTopic];
  return itemTags.some((tag) =>
    accepted.some((a) => a.toLowerCase() === tag.toLowerCase())
  );
}
