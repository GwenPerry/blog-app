import { Link } from 'react-router';
import './header.css'

function Header(){
    return(
        <header className = "header">
            <h1>Gwen's Blog</h1>

            <nav>
                <Link to="/">Home</Link>
                <Link to="">About</Link>
                <Link to="/contact">Contact</Link>
            </nav>
        </header>
    )
}

export default Header;