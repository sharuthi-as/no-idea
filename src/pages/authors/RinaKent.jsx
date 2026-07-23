import { Link } from "react-router-dom";

function RinaKent() {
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
          <h1>Rina Kent</h1>

          <h3>Country</h3>
          <p>United Kingdom</p>

          <h3>Biography</h3>
          <p>
            Rina Kent is a bestselling romance author known for her dark romance
            novels featuring complex characters, emotional drama, and suspense.
          </p>

          <h3>Famous Books</h3>
          <ul>
            <li>God of Fury</li>
            <li>God of Malice</li>
            <li>Empire of Hate</li>
          </ul>

          <Link to="/authors">
            <button>Back to Authors</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default RinaKent;