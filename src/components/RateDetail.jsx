import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchRateByCode } from "../api/client.js";

export default function RateDetail() {
  const { code } = useParams();
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const r = await fetchRateByCode(code, true);
        if (!r) throw new Error("Měna nenalezena");
        setRate(r);
      } catch (e) {
        setError(e.message || "Chyba při načítání detailu");
      } finally {
        setLoading(false);
      }
    })();
  }, [code]);

  if (loading) return <p>Načítám…</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 m-0">Detail: {rate.shortName}</h2>
          <Link to="/" className="btn btn-outline-secondary btn-sm">Zpět</Link>
        </div>

        <div className="table-responsive">
          <table className="table table-bordered">
            <tbody>
              <tr>
                <th>Kód</th>
                <td>{rate.shortName}</td>
              </tr>
              <tr>
                <th>Název</th>
                <td>{rate.name || "-"}</td>
              </tr>
              <tr>
                <th>Země</th>
                <td>{rate.country || "-"}</td>
              </tr>
              <tr>
                <th>Platnost od</th>
                <td>{rate.validFrom ? new Date(rate.validFrom).toLocaleString() : "-"}</td>
              </tr>
              <tr>
                <th>Move</th>
                <td>{rate.move ?? "-"}</td>
              </tr>
              <tr>
                <th>Amount</th>
                <td>{rate.amount ?? "-"}</td>
              </tr>
              <tr>
                <th>Val Buy</th>
                <td>{rate.valBuy ?? "-"}</td>
              </tr>
              <tr>
                <th>Val Sell</th>
                <td>{rate.valSell ?? "-"}</td>
              </tr>
              <tr>
                <th>Curr Mid</th>
                <td>{rate.currMid ?? "-"}</td>
              </tr>
              <tr>
                <th>Version</th>
                <td>{rate.version ?? "-"}</td>
              </tr>
              <tr>
                <th>ČNB Mid</th>
                <td>{rate.cnbMid ?? "-"}</td>
              </tr>
              <tr>
                <th>ECB Mid</th>
                <td>{rate.ecbMid ?? "-"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
