import { Link } from "react-router-dom";
import cover from "../../assets/almond.jpg";

function Almond() {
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
            <h1>Almond</h1>

            <h3>Author</h3>
            <p>Sohn Won-pyung</p>

            <h3>Genre</h3>
            <p>Psychological Fiction</p>

            <h3>Description</h3>
            <p>
              A moving coming-of-age story about a boy born with a condition
              that limits his ability to feel emotions.
            </p>

            <Link to="/books/the-girl-in-the-glass-case">← Previous</Link>

            <br /><br />

            <Link to="/books">
              <button>Back to Books</button>
            </Link>

            <br /><br />

            <Link to="/books/good-girls-guide-to-murder">
              Next →
            </Link>
          </div>

          <div className="book-image">
            <img src={cover} alt="Almond" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Almond;