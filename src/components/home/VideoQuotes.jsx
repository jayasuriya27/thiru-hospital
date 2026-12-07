
"use client";
import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay, FaQuoteLeft } from "react-icons/fa";
import { videoBlock } from "@/data/home";

export default function VideoQuotes() {
  return (
    <section className="hm-video">
      <div className="hm-video-media">
        {videoBlock.src ? <LoopVideo /> : <YouTubeOrPicture />}
      </div>

      <div className="hm-quotes">
        <div className="hm-quotes-inner">
          <div className="hm-quotes-head">
            <span className="hm-quotes-icon" aria-hidden="true"><FaQuoteLeft /></span>
            <h2>{videoBlock.heading ?? "Words that guide our care"}</h2>
          </div>
          <ul>
            {videoBlock.quotes.map((q) => (
              <li key={q.by}>
                <blockquote>{q.text}</blockquote>
                <cite>{q.by}</cite>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Silent looping video that starts by itself (browsers only allow autoplay when muted).
function LoopVideo() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { v.play().catch(() => {}); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };

  return (
    <>
      <video
        ref={ref}
        src={videoBlock.src}
        poster={videoBlock.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={videoBlock.alt}
      />
      <button type="button" className="hm-video-toggle" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
        {playing ? <FaPause /> : <FaPlay />}
      </button>
    </>
  );
}

// Fallback: YouTube embed (click to play) or just the picture.
function YouTubeOrPicture() {
  const [play, setPlay] = useState(false);
  const canPlay = !!videoBlock.embedUrl;

  return play && canPlay ? (
    <iframe
      src={`${videoBlock.embedUrl}${videoBlock.embedUrl.includes("?") ? "&" : "?"}autoplay=1`}
      title={videoBlock.alt}
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
    />
  ) : (
    <button
      type="button"
      className="hm-video-btn"
      onClick={() => canPlay && setPlay(true)}
      aria-label={canPlay ? "Play video" : videoBlock.alt}
      style={{ cursor: canPlay ? "pointer" : "default" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={videoBlock.thumbnail} alt={videoBlock.alt} loading="lazy" draggable="false" />
    </button>
  );
}
