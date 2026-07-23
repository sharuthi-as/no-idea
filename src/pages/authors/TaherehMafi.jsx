import { Link } from "react-router-dom";

function TaherehMafi() {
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
          <h1>Tahereh Mafi</h1>

          <h3>Country</h3>
          <p>United States</p>

          <h3>Biography</h3>
          <p>
            Tahereh Mafi is an American author best known for her bestselling
            Shatter Me series, a dystopian fantasy loved by readers around the
            world.
          </p>

          <h3>Famous Books</h3>
          <ul>
            <li>Shatter Me</li>
            <li>Destroy Me</li>
            <li>Imagine Me</li>
          </ul>

          <Link to="/authors">
            <button>Back to Authors</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default TaherehMafi;