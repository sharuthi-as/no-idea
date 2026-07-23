import { Link } from "react-router-dom";
import cover from "../../assets/good-girls-guide-to-murder.jpg";

function GoodGirlsGuideToMurder() {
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
            <h1>A Good Girl's Guide to Murder</h1>

            <h3>Author</h3>
            <p>Holly Jackson</p>

            <h3>Genre</h3>
            <p>Young Adult • Mystery</p>

            <h3>Description</h3>
            <p>
              Pip reopens a closed murder case for a school project and uncovers
              dangerous truths.
            </p>

            <Link to="/books/almond">← Previous</Link>

            <br /><br />

            <Link to="/books">
              <button>Back to Books</button>
            </Link>

            <br /><br />

            <Link to="/books/god-of-fury">Next →</Link>
          </div>

          <div className="book-image">
            <img src={cover} alt="A Good Girl's Guide to Murder" />
          </div>
        </div>
      </div>
    </>
  );
}

export default GoodGirlsGuideToMurder;