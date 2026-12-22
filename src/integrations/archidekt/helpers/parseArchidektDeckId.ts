export function parseArchidektDeckId(url: string): string {
  const parsedUrl = new URL(url);

  validateUrlLocation(parsedUrl);

  return extractDeckId(parsedUrl.pathname);
}

function validateUrlLocation(url: URL): void {
  if (url.protocol !== "https:") throw new Error("Unsupported protocol");
  if (url.hostname !== "archidekt.com") throw new Error("Unsupported domain");
  if (url.username || url.password)
    throw new Error("URL must not contain credentials");
  if (url.port) throw new Error("Unsupported port");
}

function extractDeckId(pathname: string): string {
    const [,resource,deckId] = pathname.split("/");

    if (resource !== "decks") throw new Error("Invalid deck URL path");
    if (!deckId) throw new Error("Missing deck ID");
    if (!/^\d+$/.test(deckId)) throw new Error("Invalid deck ID");

    return deckId;
}
