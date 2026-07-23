import { Link } from "react-router-dom";
import cover from "../../assets/shatter-me.jpg";

function ShatterMe() {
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
            <h1>Shatter Me</h1>

            <h3>Author</h3>
            <p>Tahereh Mafi</p>

            <h3>Genre</h3>
            <p>Dystopian • Fantasy</p>

            <h3>Description</h3>
            <p>
              Juliette's touch is lethal. As she struggles to control her power,
              she must choose between fear and freedom.
            </p>

            <Link to="/books/god-of-fury">← Previous</Link>

            <br /><br />

            <Link to="/books">
              <button>Back to Books</button>
            </Link>
          </div>

          <div className="book-image">
            <img src={cover} alt="Shatter Me" />
          </div>
        </div>
      </div>
    </>
  );
}

export default ShatterMe;