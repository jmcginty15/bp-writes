import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { primaryNav } from "../data/navigation";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <h1 className="brand">
          <Link to="/" onClick={close}>
            Brady Putzke
          </Link>
        </h1>

        <nav className="nav-desktop" aria-label="Primary">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.label}>
                {item.kind === "path" ? (
                  <Link to={item.to} className="nav-link" onClick={close}>
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="nav-link nav-link-external"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bar" aria-hidden />
          <span className="nav-toggle-bar" aria-hidden />
        </button>
      </div>

      <div
        id={menuId}
        className={`nav-drawer ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Primary mobile">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.label}>
                {item.kind === "path" ? (
                  <Link
                    to={item.to}
                    className="nav-drawer-link"
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="nav-drawer-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                  >
                    {item.label}
                    <span className="visually-hidden"> (opens in new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
