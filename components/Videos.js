"use client";

import { useEffect, useRef, useState } from "react";
import { videos } from "../data/videos";

export default function Videos() {
  const reel = useRef(null);
  const [started, setStarted] = useState([]);

  useEffect(() => {
    reel.current.scrollLeft = 200;
  }, []);

  const scroll = (dir) => reel.current.scrollBy({ left: dir * 280, behavior: "smooth" });

  // Only one video plays at a time
  const pauseOthers = (e) =>
    reel.current.querySelectorAll("video").forEach((v) => v !== e.target && v.pause());

  return (
    <section id="videos">
      <h2>Videos and reels</h2>
      <div className="vwrap">
        <div className="reel" tabIndex={0} ref={reel}>
          {videos.map((v) => (
            <div className="card vid" key={v.id}>
              {started.includes(v.id) ? (
                <div className="poster">
                  <video src={v.src} controls autoPlay playsInline onPlay={pauseOthers} style={{ width: "100%", height: "100%", background: "#000" }} />
                </div>
              ) : (
                <button className="poster" aria-label="Play video" onClick={() => setStarted((s) => [...s, v.id])} style={{ background: `url(${v.poster}) center / cover`, aspectRatio: "9 / 16", display: "grid", placeItems: "center" }}>
                  <i>▶</i>
                </button>
              )}
            </div>
          ))}
        </div>
        <button className="side l" aria-label="Previous videos" onClick={() => scroll(-1)}>‹</button>
        <button className="side r" aria-label="More videos" onClick={() => scroll(1)}>›</button>
      </div>
    </section>
  );
}
