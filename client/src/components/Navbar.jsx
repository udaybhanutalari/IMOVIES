
import { Link } from "react-router-dom";
import { Film, Search, User } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Film size={28} />
        <span>i<span className="red">MOVIES</span></span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
      </div>

      <div className="nav-actions">
        <Link to="/movies" className="search-link">
          <Search size={20} />
        </Link>
        <Link to="/login" className="login-btn">
          <User size={17} /> Sign In
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
