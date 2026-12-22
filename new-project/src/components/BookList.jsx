
import { BookCard } from "./BookCard";

function BookList({ books, onAddRead }) {
  return (
    <div className="book-grid">

      {books.map((book) => (
        <BookCard
          key={book.id}
          title={book.title}
          author={book.author}
          price={book.price}
          inStock={book.inStock}
          onAddRead={() => onAddRead(book)}
        />
      ))}

    </div>
  );
}

export default BookList;
