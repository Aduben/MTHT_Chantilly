"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLang } from "./i18n";

export type ViewerPhoto = { src: string; alt: string; caption?: string };

// Full-screen photo viewer (lightbox) built on the native <dialog> element,
// which gives focus trapping and Escape-to-close for free.
export function PhotoViewer({ photos, index, onClose, onIndex }: {
  photos: ViewerPhoto[];
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const { t } = useLang();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!photos.length) return null;
  const current = photos[index ?? 0];
  const step = (delta: number) => onIndex(((index ?? 0) + delta + photos.length) % photos.length);

  return (
    <dialog
      aria-label={t("Photo viewer")}
      className="photo-viewer"
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        else if (event.key === "ArrowLeft") step(-1);
      }}
      ref={dialogRef}
    >
      {open && (
        <figure className="photo-viewer-figure">
          <img alt={current.alt} key={current.src} src={current.src} />
          <figcaption>
            <span>{current.caption ? t(current.caption) : current.alt}</span>
            {photos.length > 1 && <small>{(index ?? 0) + 1} / {photos.length}</small>}
          </figcaption>
        </figure>
      )}
      <button aria-label={t("Close photo viewer")} autoFocus className="photo-viewer-close" onClick={onClose} type="button">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
      {photos.length > 1 && (
        <>
          <button aria-label={t("Previous photo")} className="photo-viewer-nav is-prev" onClick={() => step(-1)} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button aria-label={t("Next photo")} className="photo-viewer-nav is-next" onClick={() => step(1)} type="button">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </>
      )}
    </dialog>
  );
}

type StripProps = {
  id: string;
  variant: "union" | "groups";
  kicker: string;
  title: string;
  when: string;
  text: string;
  cta: { href: string; label: string };
  photos: ViewerPhoto[];
};

// Scroll-reveal photo strip: each photo column is a window onto an image pinned to the
// viewport, so the picture appears to stay still while the page scrolls past it.
// "union": photo | text | photo. "groups": text | wide photo.
export default function RevealStrip({ id, variant, kicker, title, when, text, cta, photos }: StripProps) {
  const { t } = useLang();
  const [viewing, setViewing] = useState<number | null>(null);

  const photoColumn = (photo: ViewerPhoto, i: number) => (
    <div className="reveal-photo" key={photo.src}>
      <span className="reveal-media" aria-hidden="true">
        <img alt="" src={photo.src} />
      </span>
      <button
        aria-label={`${t("View photo")}: ${photo.caption ? t(photo.caption) : photo.alt}`}
        className="reveal-photo-button"
        onClick={() => setViewing(i)}
        type="button"
      >
        <span className="reveal-zoom" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6" /></svg>
        </span>
      </button>
    </div>
  );

  const textColumn = (
    <div className="reveal-text">
      <p className="reveal-kicker">{t(kicker)}</p>
      <h2 className="reveal-title" id={`${id}-title`}>{t(title)}</h2>
      <p className="reveal-when">{t(when)}</p>
      <p className="reveal-copy">{t(text)}</p>
      <a className="reveal-cta" href={cta.href}>{t(cta.label)}</a>
    </div>
  );

  return (
    <section aria-labelledby={`${id}-title`} className={`reveal-strip reveal-${variant}`} id={id}>
      {variant === "union" ? (
        <>
          {photoColumn(photos[0], 0)}
          {textColumn}
          {photos[1] && photoColumn(photos[1], 1)}
        </>
      ) : (
        <>
          {textColumn}
          {photoColumn(photos[0], 0)}
        </>
      )}
      <PhotoViewer index={viewing} onClose={() => setViewing(null)} onIndex={setViewing} photos={photos} />
    </section>
  );
}
