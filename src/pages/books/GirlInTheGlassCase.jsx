import { Link } from "react-router-dom";
import cover from "../../assets/girl-in-the-glass-case.jpg";

function GirlInTheGlassCase() {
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
            <h1>The Girl in the Glass Case</h1>

            <h3>Author</h3>
            <p>Devashish Sardana</p>

            <h3>Genre</h3>
            <p>Mystery • Thriller</p>

            <h3>Description</h3>
            <p>
              A gripping mystery filled with secrets, suspense, and unexpected
              twists.
            </p>

            <Link to="/books/white-nights">← Previous</Link>

            <br /><br />

            <Link to="/books">
              <button>Back to Books</button>
            </Link>

            <br /><br />

            <Link to="/books/almond">Next →</Link>
          </div>

          <div className="book-image">
            <img src={cover} alt="The Girl in the Glass Case" />
          </div>
        </div>
      </div>
    </>
  );
}

export default GirlInTheGlassCase;