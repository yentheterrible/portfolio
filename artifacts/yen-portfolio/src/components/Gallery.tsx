import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { screenshots } from '../data';

export function Gallery() {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const shot = screenshots[index];
  const path = '/monolith/' + shot.file;
  function change(by: number) {
    setIndex(
      (current) => (current + by + screenshots.length) % screenshots.length,
    );
    setZoom(false);
  }
  const controls = (
    <div className="gallery-controls">
      <span aria-live="polite" aria-atomic="true">
        <span className="counter">
          0{index + 1} / 0{screenshots.length}
        </span>
        {shot.name}
      </span>
      <button
        className="icon"
        aria-label="Previous screenshot"
        onClick={() => change(-1)}
      >
        <ArrowLeft size={19} />
      </button>
      <button
        className="icon"
        aria-label="Next screenshot"
        onClick={() => change(1)}
      >
        <ArrowRight size={19} />
      </button>
    </div>
  );
  return (
    <div className="gallery">
      <button
        ref={trigger}
        className="preview"
        aria-haspopup="dialog"
        aria-label={'Enlarge ' + shot.name + ' screenshot'}
        onClick={() => dialog.current?.showModal()}
      >
        <img
          loading="lazy"
          key={shot.file}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          src={path + '-720.webp'}
          srcSet={
            path +
            '-720.webp 720w, ' +
            path +
            '-1280.webp 1280w, ' +
            path +
            '-2160.webp ' +
            shot.width +
            'w'
          }
          sizes="(max-width: 700px) 92vw, 800px"
        />
        <span>
          <Maximize2 size={17} />
        </span>
      </button>
      {controls}
      <dialog
        ref={dialog}
        aria-label="Monolith screenshots"
        onClose={() => {
          setZoom(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (zoom) return;
          if (event.key === 'ArrowLeft') change(-1);
          if (event.key === 'ArrowRight') change(1);
        }}
      >
        <div className="viewer">
          <div className="flex items-center">
            <strong className="mr-auto">Monolith</strong>
            <button
              className="icon"
              aria-label={zoom ? 'Fit screenshot' : 'Zoom in'}
              onClick={() => {
                setZoom(!zoom);
                if (!zoom) viewport.current?.focus();
              }}
            >
              {zoom ? <ZoomOut /> : <ZoomIn />}
            </button>
            <button
              className="icon"
              aria-label="Close gallery"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          <div
            ref={viewport}
            className={zoom ? 'zoomed image-view' : 'image-view'}
            tabIndex={-1}
            role="region"
            aria-label="Screenshot"
          >
            <img
              src={path + '-2160.webp'}
              loading="lazy"
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
            />
          </div>
          {controls}
        </div>
      </dialog>
    </div>
  );
}
