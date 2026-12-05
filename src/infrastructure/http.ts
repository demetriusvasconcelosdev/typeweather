export function request(url: string) {
  return fetch(url, { headers: { Accept: "application/json" } });
}
