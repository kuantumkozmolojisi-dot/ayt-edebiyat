export function normalizeAuthorSlug(slug: string): string {
  // Keep public profile URLs ASCII-only. The database contains one legacy
  // slug with Turkish dotless ı; normalize it without changing display names.
  return slug.normalize("NFKC").toLocaleLowerCase("tr").replace(/ı/g, "i");
}

export function getAuthorHref(slug: string): string {
  return "/yazarlar/" + encodeURIComponent(slug.replace(/ı/g, "i"));
}
