
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  // Account dropdown state
  const [isOpen, setIsOpen] = useState(false);

  // Mobile hamburger menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const token = localStorage.getItem("smartbook_token");
  const userData = localStorage.getItem("smartbook_user");

  const user = userData ? JSON.parse(userData) : null;

  // Close both menus
  const closeMenus = () => {
    setIsOpen(false);
    setIsMobileMenuOpen(false);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("smartbook_token");
    localStorage.removeItem("smartbook_user");

    closeMenus();
    navigate("/login");
  };

  // Navigation links
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Discover", path: "/books" },

    ...(token
      ? [
          {
            name: "Recommendations",
            path: "/recommendations",
          },
          {
            name: "My Books",
            path: "/my-books",
          },
        ]
      : []),
  ];

  // Reusable Account dropdown content
  const renderAccountContent = () => (
    <>
      {token && user ? (
        <>
          {/* User Info */}
          <div className="px-5 py-4 border-b border-gray-200">
            <p className="font-semibold text-gray-900 break-words">
              {user.name}
            </p>

            <p className="text-sm text-gray-500 break-all mt-1">
              {user.email}
            </p>
          </div>

          {/* My Books */}
          <button
            onClick={() => {
              closeMenus();
              navigate("/my-books");
            }}
            className="w-full text-left px-5 py-3 text-gray-700 hover:bg-gray-50"
          >
            📚 My Books
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full text-left px-5 py-3 text-red-600 hover:bg-red-50 border-t border-gray-200"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          {/* Login */}
          <button
            onClick={() => {
              closeMenus();
              navigate("/login");
            }}
            className="w-full text-left px-5 py-3 text-gray-700 hover:bg-gray-50"
          >
            Login
          </button>

          {/* Create Account */}
          <button
            onClick={() => {
              closeMenus();
              navigate("/register");
            }}
            className="w-full text-left px-5 py-3 text-gray-700 hover:bg-gray-50"
          >
            Create Account
          </button>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-4">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenus}
            className="text-2xl font-bold text-indigo-600 shrink-0"
          >
            SmartBook
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenus}
                className="text-gray-700 hover:text-indigo-600 font-medium transition whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}

            {/* Desktop Account */}
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Account
              </button>

              {isOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                  {renderAccountContent()}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(!isMobileMenuOpen);
              setIsOpen(false);
            }}
            className="lg:hidden p-2 rounded-lg text-indigo-600 hover:bg-indigo-50 transition"
            aria-label={
              isMobileMenuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? (
              /* Close Icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              /* Hamburger Icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden mt-4 pt-4 border-t border-gray-200"
          >
            <div className="flex flex-col gap-2">

              {/* Mobile Navigation Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenus}
                  className="px-3 py-3 rounded-lg text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 font-medium transition"
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile Account */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between bg-indigo-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Account

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-5 w-5 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Mobile Account Content */}
              {isOpen && (
                <div className="w-full bg-white rounded-xl border border-gray-200 overflow-hidden">
                  {renderAccountContent()}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
