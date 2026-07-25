import "../css/Navbar.css"

import { Link } from 'react-router-dom';
function Navbar() {
    return (
        <nav className="navbar">
            <div className="brand-name">
                <Link to="/home">Movie App</Link>
            </div>
            <div className="Navabr-links">
                <Link to="/home" className="nav-link">Home</Link>
                <Link to="/faviourites" className="nav-link">Favourites</Link>
            </div>

        </nav>
    )
}

export default Navbar;