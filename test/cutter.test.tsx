import { describe, it, expect } from "vitest";
import { sentenceSplit, whiteSpaceSplit, grouper } from "../src/cutter";

describe("sentenceSplit", () => {
  it("splits a sting at end of sentence", () => {
    const input = "one. two? three! four";
    expect(sentenceSplit(input)).toStrictEqual([
      "one.",
      "two?",
      "three!",
      "four",
    ]);
  });
  it("returns empty array for empty string", () => {
    const input = "";
    expect(sentenceSplit(input)).toStrictEqual([]);
  });
  it("does not split on punctuation inside words", () => {
    const input = "one.two?three four";
    expect(sentenceSplit(input)).toStrictEqual([input]);
  });
});

describe("whiteSpaceSplit", () => {
  it("splits a sting on white space", () => {
    const input = "one. two? three! four";
    expect(whiteSpaceSplit(input)).toStrictEqual([
      "one.",
      "two?",
      "three!",
      "four",
    ]);
  });
  it("returns empty array for empty string", () => {
    const input = "";
    expect(whiteSpaceSplit(input)).toStrictEqual([]);
  });
  it("Splits on multiple whitespace", () => {
    const input = "one two  three   four";
    expect(whiteSpaceSplit(input)).toStrictEqual([
      "one",
      "two",
      "three",
      "four",
    ]);
  });
  it("includes tokens along with words", () => {
    const input = "one. two? three! four,";
    expect(whiteSpaceSplit(input)).toStrictEqual([
      "one.",
      "two?",
      "three!",
      "four,",
    ]);
  });
});

describe("grouper", () => {
  it("ungrouped list length equals group length - return list of single string with all words joined", () => {
    const input = ["one", "two", "three"];
    const groupLength = 3;
    expect(grouper(input, groupLength)).toStrictEqual(["one two three"]);
  });
  it("ungrouped list length less than group length - return list of single string with all words joined", () => {
    const input = ["one", "two"];
    const groupLength = 5;
    expect(grouper(input, groupLength)).toStrictEqual(["one two"]);
  });
  it("list greater than group length - return list of two strings", () => {
    const input = ["one", "two", "three", "four", "five"];
    const groupLength = 2;
    expect(grouper(input, groupLength)).toStrictEqual(["one two", "three four", "five"]);
  });
  it("empty list return empty list", () => {
    const input: string[] = [];
    const groupLength = 3;
    expect(grouper(input, groupLength)).toStrictEqual([]);
  });
  it("group length less than one returns empty list", () => {
    const input = ["one", "two", "three"];
    const groupLength = 0;
    expect(grouper(input, groupLength)).toStrictEqual([]);
  });
});
