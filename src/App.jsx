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

  return (
    <div className="app">
      <Header />
      <AddNewBook onAddBook={handleAddBook} />
      <BooksList books={books} />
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

function BooksList({ books }) {
  return (
    <div>
      {books.map((book) => (
        <Book book={book} key={book.id} />
      ))}
      <select>
        <option value="all">All</option>
        <option value="read">Read</option>
        <option value="unread">Unread</option>
      </select>
    </div>
  );
}

function Book({ book }) {
  return (
    <div className="book">
      {book.isRead ? "✅" : "❎"}
      <p>
        {book.title} {book.author}
      </p>
    </div>
  );
}
