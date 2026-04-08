import { useLayoutEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { getNovelById, novelThemeStyle } from "../data/novels";
import "../App.css";

export function BookPage() {
  const { bookId } = useParams();
  const novel = getNovelById(bookId);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [bookId]);

  if (!novel) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="site book-page" style={novelThemeStyle(novel.pageTheme)}>
      <SiteHeader />

      <main className="book-detail">
        <div className="shell book-detail-inner">
          <Link className="book-back" to="/#books">
            ← All books
          </Link>

          <article className="book-detail-article">
            <header className="book-detail-header">
              <h1 className="book-detail-title">{novel.title}</h1>
              {novel.subtitle ? (
                <p className="book-detail-subtitle">{novel.subtitle}</p>
              ) : null}
            </header>

            <div className="book-detail-grid">
              <figure className="book-detail-cover-wrap">
                <img
                  className="book-detail-cover"
                  src={novel.coverImage}
                  alt={`Cover: ${novel.title}`}
                  width={560}
                  height={840}
                  decoding="async"
                />
              </figure>

              <div className="book-detail-body">
                <h2 className="book-detail-synopsis-label">About this book</h2>
                <div
                  className={`book-synopsis book-synopsis--${novel.id} prose`}
                >
                  {novel.synopsis.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="book-detail-cta">
                  <a
                    className="btn btn-primary"
                    href={novel.purchaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buy on Amazon
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
