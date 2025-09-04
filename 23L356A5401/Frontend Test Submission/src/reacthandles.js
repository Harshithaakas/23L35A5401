// Helper functions for URL Shortener

export function generateShortUrl(url) {
  const random = Math.floor(Math.random() * 1000);
  return "http://short.ly/" + random;
}

export function addUrl(url, list, setList, setUrl) {
  if (url.trim() === "") return;

  const short = generateShortUrl(url);
  const updated = [...list, { original: url, short }];

  setList(updated);
  setUrl("");
}
