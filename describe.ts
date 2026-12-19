const PUNCTUATION = /[.!?,;:\u2026]$/;

export function describeSentence(text: string): string[] {
  const characters = Array.from(text).length;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const endsWithPunctuation = PUNCTUATION.test(text);

  return [
    `characters: ${characters}`,
    `words: ${words}`,
    `ends with punctuation: ${endsWithPunctuation ? "yes" : "no"}`,
  ];
}
