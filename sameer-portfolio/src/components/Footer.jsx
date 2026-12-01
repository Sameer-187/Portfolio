export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <p>
          &copy; {year} Sameer. Built with{' '}
          <span className="heart" aria-label="love">♥</span> using React &amp; Vite.
        </p>
      </div>
    </footer>
  );
}
