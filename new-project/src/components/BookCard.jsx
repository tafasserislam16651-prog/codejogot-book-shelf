
export function BookCard({
  title,
  author,
  price,
  inStock,
  onAddRead
}) {
  return (
    <div className="book-card">

      <div className="book-icon">
        📚
      </div>

      <h3>{title}</h3>

      <p className="author">
        By {author}
      </p>

      <h2 className="price">
        দাম: {price} টাকা
      </h2>

      {inStock ? (
        <span className="stock available">
          Stock Available
        </span>
      ) : (
        <span className="stock unavailable">
          Stock Out
        </span>
      )}

      <button
        className="read-button"
        onClick={onAddRead}
        disabled={!inStock}
      >
       {inStock ? "পড়া হয়েছে" : "Stock Out"}
      </button>

    </div>
  );
}
