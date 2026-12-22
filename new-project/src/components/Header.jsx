
function Header({ readCount }) {
  return (
    <header className="header">
      <div className="header-content">
        <div>
          <h1>📚 CodeJogot Book Shelf</h1>
          <p>Discover your next favorite book</p>
        </div>

        <div className="read-counter">
          <span>📖</span>
          <div>
            <small>Books Read</small>
            <h2>{readCount}</h2>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
