import { parseArchidektDeckId } from "./helpers";

const ARCHIDEKT_API_BASE_URL = "https://archidekt.com/api/decks";

export async function fetchArchidektDeck(
  url: string,
  fetchFn: typeof fetch = fetch,
): Promise<unknown> {
  const deckId = parseArchidektDeckId(url);
  const endpoint = `${ARCHIDEKT_API_BASE_URL}/${deckId}/`;

  let response: Response;

  try {
    response = await fetchFn(endpoint, {
      method: "GET",
      redirect: "error",
    });
  } catch {
    throw new Error("Unable to reach Archidekt");
  }

  if (!response.ok) throw new Error(getHttpErrorMessage(response.status));

  try {
    return await response.json();
  } catch {
    throw new Error("Invalid JSON response from Archidekt");
  }
}

function getHttpErrorMessage(status: number): string {
  switch (status) {
    case 403:
      return "Deck is not accessible";
    case 404:
      return "Deck not found";
    case 429:
      return "Archidekt rate limit exceeded. Please wait and try again";
    default:
      if (status >= 500)
        return "Archidekt service unavailable. Please wait and try again";

      return "Unexpected Archidekt response";
  }
}
