import { parseArchidektDeckId } from "./helpers";
import { archidektDeckSchema, type ArchidektDeck } from "./schema";

const ARCHIDEKT_API_BASE_URL = "https://archidekt.com/api/decks";

export async function fetchArchidektDeck(
  url: string,
  fetchFn: typeof fetch = fetch,
): Promise<ArchidektDeck> {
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

  let data: unknown;

  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid JSON response from Archidekt");
  }

  const result = archidektDeckSchema.safeParse(data);

  if (!result.success) {
    throw new Error("Invalid deck response from Archidekt");
  }

  return result.data;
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
