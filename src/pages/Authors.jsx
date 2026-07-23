import {Link} from "react-router-dom";

function Authors(){

    return(

        <>
        <nav>

            <Link to="/">Home</Link>
            <Link to="/books">Books</Link>
            <Link to="/authors">Authors</Link>
            <Link to="/about">About</Link>

        </nav>

        <div className="container card">

            <h1>Authors</h1>

            <ul>

                <li><Link to="/authors/fyodor-dostoevsky">Fyodor Dostoevsky</Link></li>

                <li><Link to="/authors/devashish-sardana">Devashish Sardana</Link></li>

                <li><Link to="/authors/sohn-won-pyung">Sohn Won-pyung</Link></li>

                <li><Link to="/authors/holly-jackson">Holly Jackson</Link></li>

                <li><Link to="/authors/rina-kent">Rina Kent</Link></li>

                <li><Link to="/authors/tahereh-mafi">Tahereh Mafi</Link></li>

            </ul>

        </div>

        </>

    )

}

export default Authors;