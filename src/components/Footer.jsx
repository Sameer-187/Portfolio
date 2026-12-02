const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {CURRENT_YEAR} Sameer S. Crafted with React &amp; Vite.
        </p>
        <a href="#hero" className="footer-top-link">
          Back to golden hour &uarr;
        </a>
      </div>
    </footer>
  );
}
