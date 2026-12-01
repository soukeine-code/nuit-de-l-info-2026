import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAchievement, getAchievements, getCategories, getCategory } from "./api.js";
import { Art, Badge, Plaque, RoomCard, Status, useAsync } from "./components.jsx";

export function Home() {
  const rooms = useAsync(getCategories, []);
  const featured = useAsync(() => getAchievements({ featured: "true", fictional: "false" }), []);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1 className="hero-title">MUSEUM 2046</h1>
          <p className="hero-tag">Explore the Past. Discover the Future.</p>
          <p className="hero-intro">
            Forty years of human achievement in one building. Walk through twenty years of real discoveries,
            then step into the imagined inventions of the next twenty.
          </p>
          <div className="hero-actions">
            <Link className="btn primary" to="/rooms">Explore the museum</Link>
            <Link className="btn" to="/tour">Start the guided tour</Link>
          </div>
          <div className="spine" aria-label="Timeline from 2006 to 2046">
            <div className="spine-line">
              <span className="real-line" />
              <span className="future-line" />
              <span className="here" />
            </div>
            <div className="spine-labels">
              <span>2006<small>Real achievements</small></span>
              <span className="mid">2026<small>You are here</small></span>
              <span className="end">2046<small>Fictional concepts</small></span>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>The rooms</h2>
        <Status loading={rooms.loading} error={rooms.error} />
        <div className="grid rooms-grid">{rooms.data?.map((r) => <RoomCard key={r.slug} room={r} />)}</div>
      </section>

      <section className="wrap section">
        <h2>Featured achievements</h2>
        <Status loading={featured.loading} error={featured.error} />
        <div className="grid">{featured.data?.map((a) => <Plaque key={a.slug} item={a} />)}</div>
      </section>

      <section className="wrap section">
        <div className="future-banner">
          <h2>The 2027–2046 exhibition</h2>
          <p>Imagined inventions from a future that has not happened. Every exhibit is labelled as fiction.</p>
          <Link className="btn primary" to="/future">Enter the future wing</Link>
        </div>
      </section>
    </>
  );
}

export function Rooms() {
  const rooms = useAsync(getCategories, []);
  return (
    <section className="wrap page">
      <h1>Thematic rooms</h1>
      <p className="lead">Each room gathers one kind of achievement.</p>
      <Status loading={rooms.loading} error={rooms.error} />
      <div className="grid rooms-grid">{rooms.data?.map((r) => <RoomCard key={r.slug} room={r} />)}</div>
    </section>
  );
}

export function Room() {
  const { slug } = useParams();
  const room = useAsync(() => getCategory(slug), [slug]);
  const items = useAsync(() => getAchievements({ category: slug }), [slug]);
  return (
    <section className="wrap page" style={{ "--accent": room.data?.accent }}>
      <Link to="/rooms" className="back">Back to rooms</Link>
      <Status loading={room.loading} error={room.error} />
      {room.data && (
        <>
          <h1 className="room-title">{room.data.name}</h1>
          <p className="lead">{room.data.description}</p>
        </>
      )}
      <Status loading={items.loading} error={items.error} empty={items.data?.length === 0} />
      <div className="grid">{items.data?.map((a) => <Plaque key={a.slug} item={a} />)}</div>
    </section>
  );
}

export function Collection() {
  const rooms = useAsync(getCategories, []);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [kind, setKind] = useState(""); // "", "false" (real), "true" (fictional)
  const [debounced, setDebounced] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebounced(q.trim()), 250);
    return () => clearTimeout(t);
  }, [q]);
  const items = useAsync(
    () => getAchievements({ q: debounced, category, fictional: kind }),
    [debounced, category, kind]
  );
  return (
    <section className="wrap page">
      <h1>The collection</h1>
      <div className="filters">
        <label className="search">
          <span className="sr">Search exhibits</span>
          <input type="search" placeholder="Search by title or keyword" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="chips" role="group" aria-label="Filter by room">
          <button className={!category ? "on" : ""} onClick={() => setCategory("")}>All rooms</button>
          {rooms.data?.map((r) => (
            <button key={r.slug} className={category === r.slug ? "on" : ""} onClick={() => setCategory(r.slug)}>{r.name}</button>
          ))}
        </div>
        <div className="chips" role="group" aria-label="Filter by type">
          <button className={kind === "" ? "on" : ""} onClick={() => setKind("")}>All</button>
          <button className={kind === "false" ? "on" : ""} onClick={() => setKind("false")}>Real</button>
          <button className={kind === "true" ? "on" : ""} onClick={() => setKind("true")}>Fictional</button>
        </div>
      </div>
      <Status loading={items.loading} error={items.error} empty={items.data?.length === 0} />
      <div className="grid">{items.data?.map((a) => <Plaque key={a.slug} item={a} />)}</div>
    </section>
  );
}

export function Detail() {
  const { slug } = useParams();
  const { data: a, loading, error } = useAsync(() => getAchievement(slug), [slug]);
  return (
    <section className="wrap page detail">
      <Link to="/collection" className="back">Back to the collection</Link>
      <Status loading={loading} error={error} />
      {a && (
        <article style={{ "--accent": a.category_accent }}>
          <Art item={a} tall />
          <div className="plaque-meta">
            <span className="year big">{a.year}</span>
            <Badge fictional={a.is_fictional} />
            <Link to={`/rooms/${a.category_slug}`} className="plaque-cat">{a.category_name}</Link>
          </div>
          <h1>{a.title}</h1>
          <p className="lead">{a.summary}</p>
          <p className="body">{a.description}</p>
          {a.credit && <p className="credit">Credit: {a.credit}</p>}
          {a.is_fictional && (
            <p className="note">This exhibit is an imagined invention. It has not happened.</p>
          )}
        </article>
      )}
    </section>
  );
}

export function Future() {
  const items = useAsync(() => getAchievements({ fictional: "true" }), []);
  return (
    <section className="wrap page future-page">
      <h1>The future wing, 2027–2046</h1>
      <p className="note">Everything in this wing is fiction. These are imagined innovations, not historical facts.</p>
      <Status loading={items.loading} error={items.error} empty={items.data?.length === 0} />
      <div className="grid">{items.data?.map((a) => <Plaque key={a.slug} item={a} />)}</div>
    </section>
  );
}

export function Tour() {
  const rooms = useAsync(getCategories, []);
  const [i, setI] = useState(0);
  const stops = rooms.data
    ? [
        ...rooms.data.map((r) => ({
          key: r.slug, name: r.name, text: r.description, accent: r.accent, params: { category: r.slug },
        })),
        {
          key: "future", name: "The future wing, 2027–2046", accent: "#C26BFF", params: { fictional: "true" },
          text: "The last stop. Everything here is imagined: concepts for a future that has not happened.",
        },
      ]
    : [];
  const stop = stops[i];
  const items = useAsync(
    () => (stop ? getAchievements(stop.params) : Promise.resolve([])),
    [stop?.key]
  );
  const last = stops.length - 1;
  const go = (n) => setI(Math.max(0, Math.min(last, n)));

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") setI((n) => Math.min(last, n + 1));
      if (e.key === "ArrowLeft") setI((n) => Math.max(0, n - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [last]);

  return (
    <section className="wrap page" style={{ "--accent": stop?.accent }}>
      <h1>Guided tour</h1>
      <Status loading={rooms.loading} error={rooms.error} />
      {stop && (
        <>
          <p className="lead">Stop {i + 1} of {stops.length}. Use the buttons or the arrow keys.</p>
          <div className="dots" role="group" aria-label="Tour stops">
            {stops.map((s, n) => (
              <button key={s.key} className={n === i ? "on" : ""} onClick={() => go(n)} aria-label={`Stop ${n + 1}: ${s.name}`} aria-current={n === i} />
            ))}
          </div>
          <h2 className="room-title">{stop.name}</h2>
          <p className="lead">{stop.text}</p>
          <Status loading={items.loading} error={items.error} />
          <div className="grid">{items.data?.map((a) => <Plaque key={a.slug} item={a} />)}</div>
          <div className="tour-nav">
            <button className="btn" onClick={() => go(i - 1)} disabled={i === 0}>Previous room</button>
            {i < last
              ? <button className="btn primary" onClick={() => go(i + 1)}>Next: {stops[i + 1].name}</button>
              : <Link className="btn primary" to="/collection">Browse the full collection</Link>}
          </div>
        </>
      )}
    </section>
  );
}
