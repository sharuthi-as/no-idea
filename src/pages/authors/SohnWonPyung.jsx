import { Link } from "react-router-dom";

function SohnWonPyung() {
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
          <h1>Sohn Won-pyung</h1>

          <h3>Country</h3>
          <p>South Korea</p>

          <h3>Biography</h3>
          <p>
            Sohn Won-pyung is a South Korean novelist and filmmaker. She gained
            international recognition through her bestselling novel Almond.
          </p>

          <h3>Famous Books</h3>
          <ul>
            <li>Almond</li>
            <li>Counterattacks at Thirty</li>
          </ul>

          <Link to="/authors">
            <button>Back to Authors</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default SohnWonPyung;