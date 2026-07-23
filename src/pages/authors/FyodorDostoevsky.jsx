import { Link } from "react-router-dom";

function FyodorDostoevsky() {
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

          <h1>Fyodor Dostoevsky</h1>

          <h3>Country</h3>
          <p>Russia</p>

          <h3>Biography</h3>
          <p>
            Fyodor Dostoevsky was one of Russia's greatest novelists,
            known for exploring psychology, philosophy, and human nature
            through his timeless literary works.
          </p>

          <h3>Famous Books</h3>
          <ul>
            <li>White Nights</li>
            <li>Crime and Punishment</li>
            <li>The Brothers Karamazov</li>
          </ul>

          <Link to="/authors">
            <button>Back to Authors</button>
          </Link>

        </div>
      </div>
    </>
  );
}

export default FyodorDostoevsky;