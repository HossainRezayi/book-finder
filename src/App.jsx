import { useState } from "react";

const initialBooks = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    isRead: false,
  },
  {
    id: 2,
    title: "James Clear",
    author: "Robert C. Martin",
    isRead: false,
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    isRead: false,
  },
];

export default function App() {
  const [books, setBooks] = useState(initialBooks);

  function handleAddBook(book) {
    setBooks([...books, book]);
  }

  function onTaggle(id) {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, isRead: !book.isRead } : book
      )
    );
  }

  return (
    <div className="app">
      <Header />
      <AddNewBook onAddBook={handleAddBook} />
      <BooksList books={books} onTaggle={onTaggle} />
    </div>
  );
}

function Header() {
  return <h1>📚 My Books</h1>;
}

function AddNewBook({ onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newBook = { id: crypto.randomUUID(), title, author, isRead: false };
    onAddBook(newBook);
  }

  return (
    <form className="add-new-book" onSubmit={handleSubmit}>
      <div>
        <label>Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <label>Author:</label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>

      <button>Add Book</button>
    </form>
  );
}

function BooksList({ books, onTaggle }) {
  const [filter, setFilter] = useState("all");

  return (
    <div>
      {filter === "all" &&
        books.map((book) => (
          <Book book={book} onTaggle={onTaggle} key={book.id} />
        ))}

      {filter === "read" &&
        books.map(
          (book) =>
            book.isRead && (
              <Book book={book} onTaggle={onTaggle} key={book.id} />
            )
        )}

      {filter === "unread" &&
        books.map(
          (book) =>
            !book.isRead && (
              <Book book={book} onTaggle={onTaggle} key={book.id} />
            )
        )}

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="read">Read</option>
        <option value="unread">Unread</option>
      </select>
    </div>
  );
}

function Book({ book, onTaggle }) {
  return (
    <div>
      <p className="book" onClick={() => onTaggle(book.id)}>
        {book.isRead ? "✅" : "❎"}
        {book.title} {book.author}
      </p>
    </div>
  );
}
