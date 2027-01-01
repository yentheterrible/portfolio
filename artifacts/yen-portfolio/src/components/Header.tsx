import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Menu, X } from 'lucide-react';

const links = ['Projects', 'Experience', 'About', 'Contact'].map((label) => ({
  label,
  id: label.toLowerCase(),
}));

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)!);
    function update() {
      const headerHeight = header.current!.offsetHeight;
      const current = sections
        .filter(
          (section) => section.getBoundingClientRect().top <= headerHeight + 56,
        )
        .at(-1);
      const end =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const target = sections.find(
        (section) => section.id === location.hash.slice(1),
      );
      if (end && target && target.getBoundingClientRect().top >= headerHeight)
        setActive(target.id);
      else setActive(end ? 'contact' : (current?.id ?? ''));
    }
    update();
    const events = ['scroll', 'resize', 'hashchange'];
    events.forEach((event) => window.addEventListener(event, update));
    return () =>
      events.forEach((event) => window.removeEventListener(event, update));
  }, []);

  useEffect(() => {
    if (!open) return;
    first.current?.focus({ preventScroll: true });
    function dismiss(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    }
    const desktop = matchMedia('(min-width: 44rem)');
    const close = () => setOpen(false);
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <header ref={header}>
      <div className="shell mast">
        <a
          className="wordmark"
          href="#top"
          aria-label="Yen home"
          onClick={() => setOpen(false)}
        >
          <img src="/favicon.svg" width="30" height="30" alt="" />
          yen
        </a>
        <button
          ref={button}
          className="icon menu"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
          {links.map(({ label, id }, index) => (
            <a
              key={id}
              ref={index === 0 ? first : null}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
              {id === 'contact' && <ArrowDownRight size={16} />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
