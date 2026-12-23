import { describe, expect, it, vi } from "vitest";
import { fetchArchidektDeck } from "../client";

describe("fetchArchidektDeck", () => {
  const url = "https://archidekt.com/decks/123456/test_deck_1";

  const mockDeck = {
    cards: [],
    categories: [],
    deckFormat: 3,
    id: 123456,
    name: "test_deck_1",
  };

  it("retrieves deck data from the Archidekt API", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify(mockDeck), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      }),
    );

    const result = await fetchArchidektDeck(url, mockFetch);

    expect(result).toEqual(mockDeck);
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it("constructs a secure API request", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify(mockDeck), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      }),
    );

    await fetchArchidektDeck(url, mockFetch);

    expect(mockFetch).toHaveBeenCalledWith(
      "https://archidekt.com/api/decks/123456/",
      expect.objectContaining({
        method: "GET",
        redirect: "error",
      }),
    );
  });

  it("rejects unsupported URLs before making a request", async () => {
    const mockFetch = vi.fn<typeof fetch>();

    await expect(
      fetchArchidektDeck("https://example.com/decks/123456", mockFetch),
    ).rejects.toThrow("Unsupported domain");

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it.each([
    [403, "Deck is not accessible"],
    [404, "Deck not found"],
    [429, "Archidekt rate limit exceeded"],
    [500, "Archidekt service unavailable"],
    [502, "Archidekt service unavailable"],
    [503, "Archidekt service unavailable"],
  ])(
    "handles HTTP %i with a descriptive error",
    async (status, expectedError) => {
      const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
        new Response(JSON.stringify({ error: "test_error" }), {
          status,
          headers: {
            "Content-Type": "application/json",
          },
        }),
      );

      await expect(fetchArchidektDeck(url, mockFetch)).rejects.toThrow(
        expectedError,
      );
    },
  );

  it("handles network failures", async () => {
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockRejectedValue(new TypeError("test_network_error"));

    await expect(fetchArchidektDeck(url, mockFetch)).rejects.toThrow(
      "Unable to reach Archidekt",
    );
  });

  it("handles non-Error network rejections", async () => {
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockRejectedValue("test_unknown_error");

    await expect(fetchArchidektDeck(url, mockFetch)).rejects.toThrow(
      "Unable to reach Archidekt",
    );
  });

  it.each(["test_invalid_json", "", "<html>test_error</html>"])(
    "rejects invalid JSON responses: %j",
    async (body) => {
      const fetchFn = vi.fn<typeof fetch>().mockResolvedValue(
        new Response(body, {
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
        }),
      );

      await expect(
        fetchArchidektDeck(
          "https://archidekt.com/decks/123456/test_deck_1",
          fetchFn,
        ),
      ).rejects.toThrow("Invalid JSON response from Archidekt");
    },
  );

  it.each([
    null,
    {},
    { ...mockDeck, cards: undefined },
    { ...mockDeck, cards: [null] },
    { ...mockDeck, deckFormat: "3" },
  ])("rejects structurally invalid deck responses: %j", async (deck) => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify(deck), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        }
      })
    );

    await expect(
      fetchArchidektDeck(url, mockFetch),
    ).rejects.toThrow("Invalid deck response from Archidekt");
  });

  it("returns only validated deck properties", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          ...mockDeck,
          unexpectedProperty: "test_value_1",
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json"
          }
        }
      )
    );

    const result = await fetchArchidektDeck(url, mockFetch);

    expect(result).toEqual(mockDeck);
  })
});
