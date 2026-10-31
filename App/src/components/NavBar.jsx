
import { useState } from "react";
import { Link } from "react-router";
import { FaSearch, FaBars, FaTimes } from "react-icons/fa";

const NavBar = () => {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    console.log("Search:", search.trim());

    // Add your product search logic here.
  };

  const navLinkClass =
    "block py-2 transition hover:text-amber-400 lg:hover:underline lg:hover:underline-offset-8";

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--navbar-color)] text-white shadow-md">
      <nav className="mx-auto flex min-h-20 max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="shrink-0">
          <img
            src="/Logo.png"
            alt="ShopEasy Logo"
            className="h-14 w-24 object-contain sm:h-16 sm:w-28"
          />
        </Link>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-md flex-1 md:flex"
        >
          
        </form>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-5 text-base font-semibold lg:flex xl:gap-7 xl:text-lg">
          <li>
            <a href="/#top" className={navLinkClass}>
              Home
            </a>
          </li>

          <li>
            <a href="/#categories" className={navLinkClass}>
              Categories
            </a>
          </li>

          <li>
            <a href="/#about" className={navLinkClass}>
              About
            </a>
          </li>

          <li>
            <a href="/#contact" className={navLinkClass}>
              Contact
            </a>
          </li>

          <li>
            <Link to="/signIn" className={navLinkClass}>
              Sign Up
            </Link>
          </li>

          <li>
            <Link to="/logIn" className={navLinkClass}>
              Login
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded p-2 text-2xl transition hover:text-amber-400 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-white/10 px-5 pb-5 pt-3 lg:hidden">
          <form onSubmit={handleSearch} className="mb-4 flex md:hidden">
          
          </form>

          <ul className="flex flex-col gap-1 text-base font-semibold">
            <li>
              <Link to="/" onClick={closeMenu} className={navLinkClass}>
                Home
              </Link>
            </li>

            <li>
              <a href="/#categories" onClick={closeMenu} className={navLinkClass}>
                Categories
              </a>
            </li>

            <li>
              <a href="/#about" onClick={closeMenu} className={navLinkClass}>
                About
              </a>
            </li>

            <li>
              <a href="/#contact" onClick={closeMenu} className={navLinkClass}>
                Contact
              </a>
            </li>

            <li>
              <Link to="/signIn" onClick={closeMenu} className={navLinkClass}>
                Sign Up
              </Link>
            </li>

            <li>
              <Link to="/logIn" onClick={closeMenu} className={navLinkClass}>
                Login
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default NavBar;