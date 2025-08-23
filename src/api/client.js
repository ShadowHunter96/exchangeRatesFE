const BASE_URL = import.meta.env.VITE_BASE_URL;

export async function fetchRates(usedb = true) {
  const url = `${BASE_URL}/api/rate-items?usedb=${usedb}`;
  const res = await fetch(url);
  const ct = res.headers.get("content-type") || "";

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`API ${res.status} – ${txt.slice(0, 120)}`);
  }

  if (!ct.includes("application/json")) {
    const txt = await res.text();
    throw new Error(`Unexpected response (not JSON): ${txt.slice(0, 120)}…`);
  }

  return res.json();
}

/**
 * Vrátí detail konkrétní měny podle shortName.
 */
export async function fetchRateByCode(code, usedb = true) {
  const list = await fetchRates(usedb);
  return list.find(
    (r) => r.shortName?.toUpperCase() === code.toUpperCase()
  );
}
