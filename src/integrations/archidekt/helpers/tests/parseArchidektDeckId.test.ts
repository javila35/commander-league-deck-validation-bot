import { describe, expect, it } from "vitest";
import { parseArchidektDeckId } from "../parseArchidektDeckId.js";

describe("parseArchidektDeckId", () => {
  it.each([
    ["a standard deck URL", "https://archidekt.com/decks/17988882/test_deck_1"],
    ["a URL without a deck name", "https://archidekt.com/decks/17988882"],
    ["a URL with a trailing slash", "https://archidekt.com/decks/17988882/"],
    [
      "a URL with query parameters",
      "https://archidekt.com/decks/17988882?foo=bar",
    ],
    ["a URL with a fragment", "https://archidekt.com/decks/17988882#section"],
  ])("extracts the deck ID from %s", (_, url) => {
    expect(parseArchidektDeckId(url)).toBe("17988882");
  });

  it.each([
    ["an alphabetic deck ID", "https://archidekt.com/decks/abc"],
    ["an alphanumeric deck ID", "https://archidekt.com/decks/123abc"],
    ["a negative deck ID", "https://archidekt.com/decks/-123"],
    ["a decimal deck ID", "https://archidekt.com/decks/123.45"],
    ["a missing deck ID", "https://archidekt.com/decks/"],
  ])("rejects %s", (_, url) => {
    expect(() => parseArchidektDeckId(url)).toThrow();
  });

  it.each([
    ["an unsupported domain", "https://moxfield.com/decks/17988882"],
    [
      "a deceptive domain suffix",
      "https://archidekt.com.example.com/decks/17988882",
    ],
    ["a deceptive domain prefix", "https://fakearchidekt.com/decks/17988882"],
    ["an insecure HTTP URL", "http://archidekt.com/decks/17988882"],
    ["an unsupported protocol", "ftp://archidekt.com/decks/17988882"],
    ["an incorrect path", "https://archidekt.com/cards/17988882"],
    ["a misleading path", "https://archidekt.com/not-decks/17988882"],
    [
      "a URL containing credentials",
      "https://user:password@archidekt.com/decks/17988882",
    ],
    ["a nonstandard port", "https://archidekt.com:8080/decks/17988882"],
  ])("rejects %s", (_, url) => {
    expect(() => parseArchidektDeckId(url)).toThrow();
  });

  it.each([
    "",
    " ",
    "not a url",
    "/decks/123456",
    "archidekt.com/decks/123456",
  ])("rejects malformed URL: %j", (url) => {
    expect(() => parseArchidektDeckId(url)).toThrow("Invalid URL");
  });

  it("accepts a URL with surrounding whitespace", () => {
    expect(parseArchidektDeckId(" https://archidekt.com/decks/123456 ")).toBe(
      "123456",
    );
  });
});
