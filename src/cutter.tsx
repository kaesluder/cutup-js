/**
 * Splits a string into sentences at punctuation marks followed by whitespace.
 * Uses positive lookbehind to split after sentence-ending punctuation (., ?, !).
 * 
 * @param raw - The input string to split into sentences
 * @returns An array of sentence strings, or empty array if input is empty
 * 
 * @example
 * ```typescript
 * sentenceSplit("Hello world. How are you? I'm fine!")
 * // Returns: ["Hello world.", "How are you?", "I'm fine!"]
 * ```
 */
export function sentenceSplit(raw: string): string[] {
  if (raw.length === 0) {
    return [];
  }
  const re = /(?<=[\?\.\!])\s/;
  return raw.split(re);
}

/**
 * Splits a string into words by whitespace characters.
 * Treats any sequence of whitespace characters as a single delimiter.
 * 
 * @param raw - The input string to split by whitespace
 * @returns An array of word strings (including punctuation), or empty array if input is empty
 * 
 * @example
 * ```typescript
 * whiteSpaceSplit("one two   three\tfour")
 * // Returns: ["one", "two", "three", "four"]
 * 
 * whiteSpaceSplit("hello, world!")
 * // Returns: ["hello,", "world!"]
 * ```
 */
export function whiteSpaceSplit(raw: string): string[] {
  if (raw.length === 0) {
    return [];
  }
  const re = /\s+/;
  return raw.split(re);
}

/**
 * Groups an array of strings into chunks of specified length, joining each group with spaces.
 * If the last group has fewer items than groupLength, it will still be included.
 * 
 * @param ungroupedList - Array of strings to group
 * @param groupLength - Number of items per group (must be >= 1)
 * @returns Array of space-joined strings, or empty array if groupLength < 1
 * 
 * @example
 * ```typescript
 * grouper(["one", "two", "three", "four", "five"], 2)
 * // Returns: ["one two", "three four", "five"]
 * 
 * grouper(["a", "b", "c"], 3)
 * // Returns: ["a b c"]
 * 
 * grouper(["x", "y"], 5)
 * // Returns: ["x y"]
 * ```
 */
export function grouper(
  ungroupedList: string[],
  groupLength: number,
): string[] {
  if (groupLength < 1) {
    return [];
  }
  const output: string[] = [];
  let index = 0;
  while (index < ungroupedList.length) {
    const group = ungroupedList.slice(index, index + groupLength);
    output.push(group.join(" "));
    index += groupLength;
  }
  return output;
}
