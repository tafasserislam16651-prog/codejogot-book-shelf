
import { useState } from "react";
import { books } from "./data";
import Header from "./components/Header";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  const [category, setCategory] = useState("All");

  const [readBooks, setReadBooks] = useState([]);

  const categories = [
    "All",
    "Programming",
    "Story",
    "Science"
  ];

  // Category Filter
  const filteredBooks =
    category === "All"
      ? books
      : books.filter(
          (book) => book.category === category
        );

  // Stock Available Books
  const availableBooks = books.filter(
    (book) => book.inStock
  );

  // Add Book to Read List
  function handleAddRead(book) {
    setReadBooks((previousBooks) => {
      const alreadyAdded = previousBooks.some(
        (item) => item.id === book.id
      );

      if (alreadyAdded) {
        return previousBooks;
      }

      return [...previousBooks, book];
    });
  }

  return (
    <div className="app">

      <Header readCount={readBooks.length} />

      <main className="container">

        <section className="welcome">
          <h2>Welcome to Book Shelf 📚</h2>
          <p>
            Explore books, discover knowledge
            and build your reading habit.
          </p>
        </section>

        {/* Category Section */}

        <section className="category-section">

          <h2>Browse Categories</h2>

          <div className="category-buttons">

            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}

          </div>

        </section>

        {/* All Books */}

        <section className="books-section">

          <h2>
            {category === "All"
              ? "All Books"
              : `${category} Books`}
          </h2>

          <p className="section-description">
            Showing {filteredBooks.length} books
          </p>

          <BookList
            books={filteredBooks}
            onAddRead={handleAddRead}
          />

        </section>

        {/* Available Books */}

        <section className="books-section">

          <h2>
            Stock-এ আছে ({availableBooks.length} টি বই)
          </h2>

          <BookList
            books={availableBooks}
            onAddRead={handleAddRead}
          />

        </section>

        {/* Reading List */}

        <section className="reading-section">

          <h2>📖 আমার পড়ার তালিকা</h2>

          {readBooks.length === 0 ? (
            <p>এখনো কোনো বই পড়ার তালিকায় যোগ করেননি।</p>
          ) : (
            <ul>
              {readBooks.map((book) => (
                <li key={book.id}>
                  {book.title} — {book.author}
                </li>
              ))}
            </ul>
          )}

          <h3>
            মোট পড়ার বই: {readBooks.length}
          </h3>

        </section>

      </main>

      <footer className="footer">
        <p>
          © 2026 CodeJogot Book Shelf |
          Built with React
        </p>
      </footer>

    </div>
  );
}

export default App;
