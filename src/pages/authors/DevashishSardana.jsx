import { Link } from "react-router-dom";

function DevashishSardana() {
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
          <h1>Devashish Sardana</h1>

          <h3>Country</h3>
          <p>India</p>

          <h3>Biography</h3>
          <p>
            Devashish Sardana is an Indian author known for writing gripping
            mystery and thriller novels that keep readers engaged until the
            very last page.
          </p>

          <h3>Famous Books</h3>
          <ul>
            <li>The Girl in the Glass Case</li>
          </ul>

          <Link to="/authors">
            <button>Back to Authors</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default DevashishSardana;