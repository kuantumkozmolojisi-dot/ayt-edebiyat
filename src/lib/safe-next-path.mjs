/**
 * Resolve a post-authentication destination without permitting external,
 * protocol-relative, encoded protocol-relative, or auth-loop redirects.
 *
 * @param {string | null | undefined} requestedPath
 * @param {string} origin
 * @returns {string}
 */
export function getSafeNextPath(requestedPath, origin) {
  const fallback = "/panel";

  if (
    typeof requestedPath !== "string" ||
    requestedPath.length === 0 ||
    requestedPath.length > 2048 ||
    !requestedPath.startsWith("/") ||
    requestedPath.startsWith("//") ||
    requestedPath.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(requestedPath)
  ) {
    return fallback;
  }

  try {
    const base = new URL(origin);
    const destination = new URL(requestedPath, base);
    if (destination.origin !== base.origin) return fallback;

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(destination.pathname);
    } catch {
      return fallback;
    }

    if (
      decodedPath.startsWith("//") ||
      decodedPath.includes("\\") ||
      /[\u0000-\u001f\u007f]/.test(decodedPath) ||
      /^\/(?:giris|kayit|auth\/callback)(?:\/|$)/i.test(decodedPath)
    ) {
      return fallback;
    }

    return destination.pathname + destination.search + destination.hash;
  } catch {
    return fallback;
  }
}
