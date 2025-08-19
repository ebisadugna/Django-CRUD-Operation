import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('');
  const [releaseYear, setReleaseYear] = useState(0);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/books/");
      const data = await response.json();
      setBooks(data);
    } catch (err) {
      console.log(err);
    }
  };

  const addBook = async () => {
    const bookData = {
      title: title,
      release_year: releaseYear
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/books/create/", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      });

      const data = await response.json();
      setBooks((prevBooks) => [...prevBooks, data]);
      setTitle('');
      setReleaseYear(0);
      setNewTitle('');
      fetchBooks();
    } catch (err) {
      console.log(err);
    }
  };

  const updateTitle = async (pk, release_year) => {
    const bookData = {
      title: newTitle,
      release_year: release_year
    };

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/books/${pk}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      });

      const data = await response.json();
      setBooks((prevBooks) =>
        prevBooks.map((book) =>
          book.id === pk ? data : book
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const deleteBook = async (pk) => {
    try {
      await fetch(`http://127.0.0.1:8000/api/books/${pk}/`, {
        method: 'DELETE',
      });

      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== pk));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
        📚 Book Website
      </h1>

      {/* Add Book Form */}
      <div className="max-w-xl mx-auto bg-white shadow-md rounded-xl p-6 mb-8">
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Book Title..."
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="number"
            placeholder="Release Year..."
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
            onChange={(e) => setReleaseYear(e.target.value)}
          />
          <button
            onClick={addBook}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            ➕ Add Book
          </button>
        </div>
      </div>

      {/* Book List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white shadow-lg rounded-xl p-6 flex flex-col gap-3"
          >
            <p className="text-lg font-semibold text-gray-800">
              Title: <span className="text-indigo-600">{book.title}</span>
            </p>
            <p className="text-gray-600">Release Year: {book.release_year}</p>

            <input
              type="text"
              placeholder="New Title..."
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400"
              onChange={(e) => setNewTitle(e.target.value)}
            />

            <div className="flex gap-3 mt-3">
              <button
                onClick={() => updateTitle(book.id, book.release_year)}
                className="flex-1 bg-yellow-500 text-white px-3 py-2 rounded-lg shadow hover:bg-yellow-600 transition"
              >
                ✏️ Change Title
              </button>
              <button
                onClick={() => deleteBook(book.id)}
                className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg shadow hover:bg-red-700 transition"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App
