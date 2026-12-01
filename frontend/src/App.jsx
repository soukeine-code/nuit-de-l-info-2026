import { useEffect } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Collection, Detail, Future, Home, Room, Rooms, Tour } from "./pages.jsx";


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <header className="nav">
        <div className="wrap nav-in">
          <Link to="/" className="brand">MUSEUM 2046</Link>
          <nav aria-label="Main">
            <NavLink to="/rooms">Rooms</NavLink>
            <NavLink to="/collection">Collection</NavLink>
            <NavLink to="/future">Future</NavLink>
            <NavLink to="/tour" className="tour-link">Guided tour</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/rooms/:slug" element={<Room />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/achievements/:slug" element={<Detail />} />
          <Route path="/future" element={<Future />} />
          <Route path="/tour" element={<Tour />} />
          <Route path="*" element={<section className="wrap page"><h1>Room not found</h1><Link className="btn" to="/">Back to the entrance</Link></section>} />
        </Routes>
      </main>
      <footer className="foot">
        <div className="wrap">
          Exhibits dated 2006–2026 are real achievements. Exhibits dated 2027–2046 are fictional future concepts.
        </div>
      </footer>
    </>
  );
}
