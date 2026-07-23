import { Link } from "react-router-dom";
import cover from "../../assets/god-of-fury.jpg";

function GodOfFury() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/authors">Authors</Link>
        <Link to="/about">About</Link>
      </nav>

      <div className="container">
        <div className="card book-layout">
          <div className="book-text">
            <h1>God of Fury</h1>

            <h3>Author</h3>
            <p>Rina Kent</p>

            <h3>Genre</h3>
            <p>Dark Romance</p>

            <h3>Description</h3>
            <p>
              An intense dark romance exploring obsession, loyalty, and
              emotional conflict.
            </p>

            <Link to="/books/good-girls-guide-to-murder">← Previous</Link>

            <br /><br />

            <Link to="/books">
              <button>Back to Books</button>
            </Link>

            <br /><br />

            <Link to="/books/shatter-me">Next →</Link>
          </div>

          <div className="book-image">
            <img src={cover} alt="God of Fury" />
          </div>
        </div>
      </div>
    </>
  );
}

export default GodOfFury;