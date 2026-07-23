import {Link} from "react-router-dom";

function Books(){

    return(

        <>

        <nav>

            <Link to="/">Home</Link>
            <Link to="/books">Books</Link>
            <Link to="/authors">Authors</Link>
            <Link to="/about">About</Link>

        </nav>

        <div className="container">

            <h1>Books</h1>

            <div className="book-list">

                <div className="book-item">
                    <Link to="/books/white-nights">
                        White Nights
                    </Link>
                </div>

                <div className="book-item">
                    <Link to="/books/the-girl-in-the-glass-case">
                        The Girl in the Glass Case
                    </Link>
                </div>

                <div className="book-item">
                    <Link to="/books/almond">
                        Almond
                    </Link>
                </div>

                <div className="book-item">
                    <Link to="/books/good-girls-guide-to-murder">
                        A Good Girl's Guide to Murder
                    </Link>
                </div>

                <div className="book-item">
                    <Link to="/books/god-of-fury">
                        God of Fury
                    </Link>
                </div>

                <div className="book-item">
                    <Link to="/books/shatter-me">
                        Shatter Me
                    </Link>
                </div>

            </div>

        </div>

        </>

    )

}

export default Books;