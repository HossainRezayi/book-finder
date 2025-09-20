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
    id: 1,
    title: "Deep Work",
    author: "Cal Newport",
    isRead: false,
  },
];

export default function App() {
  return (
    <div className="app">
      <Header />
      <AddNewBook />
      <BooksList books={initialBooks} />
    </div>
  );
}

function Header() {
  return <h1>📚 My Books</h1>;
}

function AddNewBook() {
  return (
    <div className="add-new-book">
      <div>
        <label>Title:</label>
        <input type="text" />
      </div>

      <div>
        <label>Author:</label>
        <input type="text" />
      </div>

      <button>Add Book</button>
    </div>
  );
}

function BooksList({ books }) {
  return (
    <div>
      {books.map((book) => (
        <Book book={book} />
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
