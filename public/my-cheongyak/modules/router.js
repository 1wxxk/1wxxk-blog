/** @returns {Record<string, string>} */
function parseQueryString(qs) {
  /** @type {Record<string, string>} */
  const query = {};
  if (!qs) return query;
  const params = new URLSearchParams(qs);
  for (const [key, val] of params.entries()) {
    query[key] = val;
  }
  return query;
}

export function parseRoute(rawHash) {
  const cleaned = String(rawHash || "").replace(/^#/, "");
  if (!cleaned || cleaned === "/") {
    return { path: "/", parts: [], query: {}, anchor: null };
  }

  let routePart = cleaned;
  let anchor = null;
  const secondHash = cleaned.indexOf("#");
  if (secondHash >= 0) {
    routePart = cleaned.slice(0, secondHash);
    const rawAnchor = cleaned.slice(secondHash + 1);
    try {
      anchor = rawAnchor ? decodeURIComponent(rawAnchor) : null;
    } catch {
      anchor = rawAnchor || null;
    }
  }

  if (!routePart.startsWith("/")) {
    return {
      path: "/",
      parts: [],
      query: {},
      anchor: cleaned,
    };
  }

  const qIdx = routePart.indexOf("?");
  const pathOnly = qIdx >= 0 ? routePart.slice(0, qIdx) : routePart;
  const qs = qIdx >= 0 ? routePart.slice(qIdx + 1) : "";
  const parts = pathOnly
    .split("/")
    .filter(Boolean)
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    });

  return {
    path: `/${parts.join("/")}`,
    parts,
    query: parseQueryString(qs),
    anchor,
  };
}

/**
 * @param {string} docId
 * @param {string} [tab]
 * @param {string | null} [anchor]
 */
export function buildDocHref(docId, tab = "beginner", anchor) {
  const encodedId = encodeURIComponent(docId);
  const query = tab === "original" ? "?tab=original" : "";
  const hash = anchor ? `#${anchor}` : "";
  return `#/docs/${encodedId}${query}${hash}`;
}

export function buildFeatureHref(featureId, tab = "overview") {
  const encodedId = encodeURIComponent(featureId);
  const query = tab && tab !== "overview" ? `?tab=${encodeURIComponent(tab)}` : "";
  return `#/features/${encodedId}${query}`;
}

export function buildCodeHref(tab = "trace", params = {}) {
  const search = new URLSearchParams();
  search.set("tab", tab);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") {
      search.set(k, String(v));
    }
  }
  return `#/code?${search.toString()}`;
}

export function buildIssueHref(number) {
  return `#/issues/${encodeURIComponent(String(number))}`;
}

export function buildDecisionHref(id) {
  return id ? `#/decisions/${encodeURIComponent(id)}` : "#/decisions";
}
