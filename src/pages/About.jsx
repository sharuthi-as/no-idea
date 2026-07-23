import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/authors">Authors</Link>
        <Link to="/about">About</Link>
      </nav>

      <div className="container">
        <div className="card">

          <h1>About Our Book Store</h1><br />

          <p>
            Welcome to <strong>Online Book Store</strong>, a place where every
            page opens the door to a new adventure. Whether you're captivated by
            timeless classics, thrilling mysteries, emotional romances,
            psychological fiction, or breathtaking fantasy worlds, there's
            something here for every reader.
          </p>

          <p>
            Beyond exploring books, you can also discover the talented authors
            behind them and learn about their journeys, inspirations, and other
            remarkable works.
          </p>

          <p style={{ fontStyle: "italic", textAlign: "center", marginTop: "20px" }}>
            "A reader lives a thousand lives before they die.
            The person who never reads lives only one."
          </p>

          <br />

          <Link to="/">
            <button>Home</button>
          </Link>

          {" "}

          <Link to="/books">
            <button>Browse Books</button>
          </Link>

        </div>
      </div>
    </>
  );
}

export default About;