import { useCallback, useEffect, useRef, useState } from 'react';

// Photo slideshow with arrows, thumbnails, autoplay and keyboard support.
export default function Gallery({ images, interval = 5000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const thumbsRef = useRef(null);
  const count = images.length;

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return undefined;
    const id = setTimeout(() => go(index + 1), interval);
    return () => clearTimeout(id);
  }, [index, paused, interval, go, count]);

  useEffect(() => {
    const thumb = thumbsRef.current?.children[index];
    thumb?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [index]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(index - 1);
    if (e.key === 'ArrowRight') go(index + 1);
  };

  if (!count) return null;

  return (
    <div
      className="gallery"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="gallery-stage">
        {images.map((img, i) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            className={i === index ? 'active' : ''}
            loading={i === 0 ? 'eager' : 'lazy'}
            aria-hidden={i !== index}
          />
        ))}
        <button type="button" className="gallery-arrow prev" aria-label="Previous photo" onClick={() => go(index - 1)}>
          ‹
        </button>
        <button type="button" className="gallery-arrow next" aria-label="Next photo" onClick={() => go(index + 1)}>
          ›
        </button>
        <div className="gallery-counter">
          {index + 1} / {count}
        </div>
      </div>
      <div className="gallery-thumbs" ref={thumbsRef}>
        {images.map((img, i) => (
          <button
            type="button"
            key={img.src}
            className={i === index ? 'active' : ''}
            aria-label={`Show photo ${i + 1}`}
            onClick={() => go(i)}
          >
            <img src={img.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
