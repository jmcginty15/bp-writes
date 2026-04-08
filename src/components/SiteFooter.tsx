import { JmWebDevLogo } from "./JmWebDevLogo";

const JM_WEB_DEV_URL = "https://jmwebdevelopment.net/";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-row">
          <p className="footer-copy">© {year} Brady Putzke</p>
          <div className="site-footer-credit">
            <div className="site-footer-credit-inner">
              <a
                href={JM_WEB_DEV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-credit-logo-link"
                aria-label="JM Web Development LLC"
              >
                <JmWebDevLogo className="site-footer-credit-logo" />
              </a>
              <span className="site-footer-credit-lead">Web design by </span>
              <a
                href={JM_WEB_DEV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer-credit-name-link"
              >
                JM Web Development LLC
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
