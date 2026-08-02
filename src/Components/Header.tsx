import { Link, NavLink } from "react-router-dom";
import { Search, Menu } from "lucide-react";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          Oru Business Story
        </Link>

        <nav className="hidden md:flex items-center gap-8">

          <NavLink
            to="/"
            className="hover:text-blue-600 transition"
          >
            Home
          </NavLink>

          <NavLink
            to="/categories"
            className="hover:text-blue-600 transition"
          >
            Categories
          </NavLink>

          <NavLink
            to="/featured"
            className="hover:text-blue-600 transition"
          >
            Featured
          </NavLink>

          <NavLink
            to="/about"
            className="hover:text-blue-600 transition"
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className="hover:text-blue-600 transition"
          >
            Contact
          </NavLink>

        </nav>

        <div className="flex items-center gap-4">

          <Link
            to="/search"
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <Search size={22} />
          </Link>

          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <Menu size={24} />
          </button>

        </div>

      </div>
    </header>
  );
}

export default Header;