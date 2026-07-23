import { Link } from "react-router-dom";

function HollyJackson() {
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
          <h1>Holly Jackson</h1>

          <h3>Country</h3>
          <p>United Kingdom</p>

          <h3>Biography</h3>
          <p>
            Holly Jackson is a British author best known for her young adult
            mystery novels. Her books are loved for their suspense, clever
            storytelling, and unexpected twists.
          </p>

          <h3>Famous Books</h3>
          <ul>
            <li>A Good Girl's Guide to Murder</li>
            <li>Good Girl, Bad Blood</li>
            <li>As Good As Dead</li>
          </ul>

          <Link to="/authors">
            <button>Back to Authors</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default HollyJackson;