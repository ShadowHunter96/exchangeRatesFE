import { Routes, Route, Link } from "react-router-dom";
import RatesList from "./components/RatesList.jsx";
import RateDetail from "./components/RateDetail.jsx";

export default function App() {
  return (
    <div className="container py-4">
      <header className="mb-4 d-flex justify-content-between align-items-center">
        <h1 className="h3 m-0">Kurzovní lístky</h1>
        <Link to="/" className="btn btn-outline-primary">Seznam</Link>
      </header>

      <Routes>
        <Route path="/" element={<RatesList />} />
        <Route path="/rate/:code" element={<RateDetail />} />
      </Routes>
    </div>
  );
}
