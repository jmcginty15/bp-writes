import { useLayoutEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { authorBio } from "../data/bio";
import { externalLinks } from "../data/externalLinks";
import { newsletter } from "../data/newsletter";
import { novels } from "../data/novels";
import authorPhoto from "../assets/brady-putzke.jpg";
import "../App.css";

export function HomePage() {
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div id="top" className="site">
      <SiteHeader />

      <main>
        <section className="hero" aria-labelledby="hero-kicker">
          <div className="shell hero-shell">
            <p id="hero-kicker" className="hero-kicker">
              Literary fiction
            </p>
            <p className="hero-lede">
              Author of{" "}
              <Link className="hero-book-link" to="/books/dream-house">
                <cite>Dream House</cite>
              </Link>{" "}
              and{" "}
              <Link className="hero-book-link" to="/books/my-sweet-esmeralda">
                <cite>My Sweet Esmeralda</cite>
              </Link>
              .
            </p>
            <p className="hero-note">
              New essays and fiction on Substack; book news and craft notes for
              readers who like stories that pull you in and do not let go.
            </p>
          </div>
        </section>

        <section className="newsletter-strip" aria-labelledby="nl-heading">
          <div className="shell newsletter-inner">
            <div className="newsletter-copy">
              <h2 id="nl-heading" className="newsletter-head">
                {newsletter.headline}
              </h2>
              <p className="newsletter-sub">{newsletter.subline}</p>
            </div>
            <div className="newsletter-actions">
              <a
                className="btn btn-primary"
                href={newsletter.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Subscribe
              </a>
              <a
                className="btn btn-ghost"
                href={newsletter.publicationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit publication
              </a>
            </div>
          </div>
        </section>

        <section id="books" className="section shell" aria-labelledby="books-h">
          <h2 id="books-h" className="section-heading">
            Books
          </h2>
          <p className="section-intro">
            Novels built sentence by sentence — suspense, character, and the
            kind of tension that lingers after you turn the last page.
          </p>
          <ul className="book-list">
            {novels.map((book) => (
              <li key={book.id} className="book-row">
                <Link
                  className="book-thumb"
                  to={`/books/${book.id}`}
                  aria-label={`${book.title} — view details`}
                >
                  <img
                    src={book.coverImage}
                    alt=""
                    width={112}
                    height={168}
                    decoding="async"
                  />
                </Link>
                <div className="book-row-main">
                  <Link className="book-title-link" to={`/books/${book.id}`}>
                    <h3 className="book-title">{book.title}</h3>
                  </Link>
                  {book.subtitle ? (
                    <p className="book-subtitle">{book.subtitle}</p>
                  ) : null}
                </div>
                <div className="book-row-actions">
                  <Link
                    className="book-link book-link-detail"
                    to={`/books/${book.id}`}
                  >
                    Read more
                  </Link>
                  <a
                    className="book-link book-link-amazon"
                    href={book.purchaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buy on Amazon
                    <span aria-hidden className="book-link-arrow">
                      ↗
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="section shell" aria-labelledby="about-h">
          <h2 id="about-h" className="section-heading">
            About
          </h2>
          <div className="about-layout">
            <figure className="about-photo">
              <img
                src={authorPhoto}
                alt="Brady Putzke"
                width={480}
                height={600}
                decoding="async"
              />
            </figure>
            <div className="prose about-prose">
              {authorBio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </section>

        <section
          id="connect"
          className="section section-connect shell"
          aria-labelledby="connect-h"
        >
          <h2 id="connect-h" className="section-heading">
            Connect
          </h2>
          <p className="section-intro">
            Substack, podcast, and profile — pick what you want to follow.
          </p>
          <ul className="connect-grid">
            {externalLinks.map((item) => (
              <li key={item.href}>
                <a
                  className="connect-card"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="connect-card-title">{item.label}</span>
                  <span className="connect-card-desc">{item.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
