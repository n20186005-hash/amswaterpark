import englishText from "./topics-en.txt?raw";
import { GROUP_LABELS, TOPICS, type TopicContent, type TopicGroup } from "./topics";
import type { Language } from "./content";

const englishGroupLabels: Record<TopicGroup, string> = {
  tiket: "Tickets and opening hours",
  fasilitas: "Attractions and facilities",
  kunjungan: "Planning your visit",
  transportasi: "Transport",
  kuliner: "Food and drink nearby",
  wisata: "Nearby attractions",
  itinerary: "Itineraries"
};

export const topicGroupLabels = { id: GROUP_LABELS, en: englishGroupLabels };
export function topicPath(lang: Language, slug = "") {
  return `${lang === "en" ? "/en/topics/" : "/topik/"}${slug ? `${slug}/` : ""}`;
}

const translations = new Map(englishText.trim().split("\n").map((line) => {
  const [slug, ...fields] = line.split("|");
  return [slug, fields];
}));

function translate(topic: TopicContent): TopicContent {
  const fields = translations.get(topic.slug);
  if (!fields) throw new Error(`Missing English topic: ${topic.slug}`);
  let cursor = 0;
  const next = () => {
    const field = fields[cursor++];
    if (!field?.trim()) throw new Error(`Missing English field ${cursor} for ${topic.slug}`);
    return field;
  };
  const result: TopicContent = {
    ...topic,
    category: englishGroupLabels[topic.group],
    title: next(),
    description: next(),
    h1: next(),
    lead: next(),
    sections: topic.sections.map((section) => ({
      heading: next(),
      paragraphs: section.paragraphs?.map(next),
      bullets: section.bullets?.map(next),
      callout: section.callout ? next() : undefined
    })),
    faqs: topic.faqs.map(() => [next(), next()]),
    updated: topic.updated.replace("Oktober", "October")
  };
  if (cursor !== fields.length) throw new Error(`Extra English fields for ${topic.slug}`);
  return result;
}

export const localizedTopics = { id: TOPICS, en: TOPICS.map(translate) };
