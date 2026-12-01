import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function useAsync(fn, deps) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    let off = false;
    setState((s) => ({ ...s, loading: true, error: null }));
    fn()
      .then((data) => !off && setState({ data, error: null, loading: false }))
      .catch((error) => !off && setState({ data: null, error, loading: false }));
    return () => { off = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

export function Status({ loading, error, empty }) {
  if (loading) return <p className="status" role="status">Loading the exhibits…</p>;
  if (error) return <p className="status error" role="alert">The museum API is not reachable. Start the Django server and check VITE_API_URL.</p>;
  if (empty) return <p className="status">No exhibit matches. Clear the search or choose another room.</p>;
  return null;
}

export function Badge({ fictional }) {
  return fictional
    ? <span className="badge fiction">Fictional concept</span>
    : <span className="badge real">Real achievement</span>;
}

// Image with a safe fallback: a missing or broken image never breaks the page.
export function Art({ item, tall = false }) {
  const [failed, setFailed] = useState(false);
  const show = item.image_url && !failed;
  return (
    <div className={`art ${tall ? "tall" : ""}`} style={{ "--accent": item.category_accent }}>
      {show
        ? <img src={item.image_url} alt={item.title} loading="lazy" onError={() => setFailed(true)} />
        : <span className="art-year" aria-hidden="true">{item.year}</span>}
    </div>
  );
}

export function Plaque({ item }) {
  return (
    <Link
      to={`/achievements/${item.slug}`}
      className={`plaque ${item.is_fictional ? "fiction" : ""}`}
      style={{ "--accent": item.category_accent }}
    >
      <Art item={item} />
      <div className="plaque-body">
        <div className="plaque-meta">
          <span className="year">{item.year}</span>
          <Badge fictional={item.is_fictional} />
        </div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <span className="plaque-cat">{item.category_name}</span>
      </div>
    </Link>
  );
}

export function RoomCard({ room }) {
  return (
    <Link to={`/rooms/${room.slug}`} className="room" style={{ "--accent": room.accent }}>
      <h3>{room.name}</h3>
      <p>{room.tagline}</p>
      <span className="count">{room.achievement_count} exhibits</span>
    </Link>
  );
}
