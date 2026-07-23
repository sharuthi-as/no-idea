import { Link } from "react-router-dom";
import cover from "../../assets/white-nights.jpg";

function WhiteNights() {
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
            <h1>White Nights</h1>

            <h3>Author</h3>
            <p>Fyodor Dostoevsky</p>

            <h3>Genre</h3>
            <p>Classic • Romance</p>

            <h3>Description</h3>
            <p>
              A lonely dreamer falls in love over four unforgettable nights in
              Saint Petersburg, discovering both the beauty and heartbreak of
              love.
            </p>

            <Link to="/books">
              <button>Back to Books</button>
            </Link>

            <br /><br />

            <Link to="/books/the-girl-in-the-glass-case">
              Next →
            </Link>
          </div>

          <div className="book-image">
            <img src={cover} alt="White Nights" />
          </div>
        </div>
      </div>
    </>
  );
}

export default WhiteNights;