import { Link } from "react-router-dom";
import home from "../assets/home.jpg";

function Home(){

    return(

        <>
        <nav>

            <Link to="/">Home</Link>
            <Link to="/books">Books</Link>
            <Link to="/authors">Authors</Link>
            <Link to="/about">About</Link>

        </nav>

        <div className="container">

            <div className="hero card">

                <div>

                    <h1>Online Book Store</h1>

                    <br/>

                    <p>
                        Welcome to our Online Book Store.
                        Discover bestselling novels,
                        psychological thrillers,
                        fantasy worlds and timeless classics.
                    </p>

                    <br/>

                    <Link to="/books">
                        <button>Explore Books</button>
                    </Link>

                </div>

                <img src={home} alt="Book Store"/>

            </div>

        </div>

        </>

    )

}

export default Home;