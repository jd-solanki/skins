/** Milliseconds between two words of a fixed reply. */
export const wordDelay = 60;

export const splitWords = (text: string): string[] => text.match(/\s*\S+/g) ?? [];
