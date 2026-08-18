"use client";

import { useCallback, useEffect, useRef, useState } from "react";

async function fetchPhrase() {
  const res = await fetch("/api/phrase", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch phrase");
  return res.json();
}

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reroll, setReroll] = useState(null);
  const sentinelRef = useRef(null);
  const loadingRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    try {
      const phrase = await fetchPhrase();
      setItems((prev) => [...prev, phrase]);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  const rerollItem = useCallback(async (index) => {
    setReroll(index);
    try {
      const phrase = await fetchPhrase();
      setItems((prev) => prev.map((item, i) => (i === index ? phrase : item)));
    } finally {
      setReroll(null);
    }
  }, []);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <main className="feed">
      <header className="header">
        <h1>Random Phrases</h1>
        <p>Прокручуй — нові фрази з'являються знизу, деякі можуть повторюватись.</p>
      </header>

      {items.map((item, i) => (
        <section className="card" key={`${item.id}-${i}`}>
          <span className="lang">{item.lang}</span>
          <p className="text">{item.text}</p>
          <button
            type="button"
            className="reroll"
            onClick={() => rerollItem(i)}
            disabled={reroll === i}
          >
            {reroll === i ? "Генерую..." : "🔀 Новий варіант"}
          </button>
        </section>
      ))}

      <div ref={sentinelRef} className="sentinel">
        {loading ? "Завантаження..." : ""}
      </div>
    </main>
  );
}
