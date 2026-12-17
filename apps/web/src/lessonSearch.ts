import { lessons } from "./lessons";

const normalize = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "");

export function searchLessons(query: string) {
  const words = query.trim().split(/\s+/).filter(Boolean).map(normalize);
  return lessons.filter((lesson) => {
    const searchable = normalize(
      `${lesson.name} ${lesson.id} ${lesson.subtitle}`,
    );
    return words.every((word) => searchable.includes(word));
  });
}
