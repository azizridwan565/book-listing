import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("https://openlibrary.org/search.json?q=programming")
      .then((res) => res.json())
      .then((data) => {
        setBooks(data.docs.slice(0, 9));
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h1>📚 Book Listing</h1>

      <div className="grid">
        {books.map((book, index) => (
          <div className="card" key={index}>
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
                  : "https://via.placeholder.com/300x400"
              }
              alt={book.title}
            />

            <div className="card-body">
              <h2>{book.title}</h2>

              <div className="meta">
                <span className="badge">{book.first_publish_year || "-"}</span>
                <div>
                  <div style={{fontSize:12, color:'#6b7280'}}><strong>Author:</strong> {book.author_name?.[0] || 'Unknown'}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;