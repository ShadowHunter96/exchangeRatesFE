// src/components/RatesList.jsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchRates } from "../api/client";

export default function RatesList() {
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usedb, setUsedb] = useState(true);
  const [q, setQ] = useState("");

  const nf = useMemo(
    () =>
      new Intl.NumberFormat("cs-CZ", {
        maximumFractionDigits: 6,
        useGrouping: true,
      }),
    []
  );

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchRates(usedb);
        setRates(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(e.message || "Chyba při načítání dat");
      } finally {
        setLoading(false);
      }
    })();
  }, [usedb]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = [...rates].sort((a, b) =>
      (a.shortName || "").localeCompare(b.shortName || "")
    );
    if (!s) return list;
    return list.filter(
      (r) =>
        r.shortName?.toLowerCase().includes(s) ||
        r.name?.toLowerCase().includes(s) ||
        r.country?.toLowerCase().includes(s)
    );
  }, [rates, q]);

  const fmt = (v) =>
    v === null || v === undefined || Number.isNaN(v) ? "-" : nf.format(v);

  if (loading) return <p>Načítám…</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
          <h2 className="h5 m-0">Aktuální kurzy</h2>

          <div className="d-flex gap-2">
            <input
              className="form-control form-control-sm"
              placeholder="Hledat (kód, název, země)…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              style={{ minWidth: 240 }}
            />
            <button
              className={`btn btn-sm ${usedb ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setUsedb(true)}
            >
              Z DB
            </button>
            <button
              className={`btn btn-sm ${!usedb ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setUsedb(false)}
            >
              Nová data (ČS API)
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover table-sm align-middle">
            <thead className="table-light">
              <tr>
                <th>Kód</th>
                <th>Název</th>
                <th>Země</th>
                <th className="text-end">Množství</th>
                <th className="text-end">Pohyb</th>
                <th className="text-end">Val Buy</th>
                <th className="text-end">Val Sell</th>
                <th className="text-end">Curr Mid</th>
                <th className="text-end">Verze</th>
                <th className="text-end">ČNB Mid</th>
                <th className="text-end">ECB Mid</th>
                <th>Platnost od</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={`${r.shortName}-${r.validFrom}`}>
                  <td className="fw-semibold">{r.shortName}</td>
                  <td>{r.name || "-"}</td>
                  <td>{r.country || "-"}</td>
                  <td className="text-end">{fmt(r.amount)}</td>
                  <td className="text-end">{fmt(r.move)}</td>
                  <td className="text-end">{fmt(r.valBuy)}</td>
                  <td className="text-end">{fmt(r.valSell)}</td>
                  <td className="text-end">{fmt(r.currMid)}</td>
                  <td className="text-end">{fmt(r.version)}</td>
                  <td className="text-end">{fmt(r.cnbMid)}</td>
                  <td className="text-end">{fmt(r.ecbMid)}</td>
                  <td>
                    <small className="text-muted">
                      {r.validFrom ? new Date(r.validFrom).toLocaleString() : "-"}
                    </small>
                  </td>
                  <td className="text-end">
                    <Link to={`/rate/${r.shortName}`} className="btn btn-sm btn-primary">
                      Detail
                    </Link>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={13} className="text-center text-muted py-4">
                    Nic nenalezeno.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
