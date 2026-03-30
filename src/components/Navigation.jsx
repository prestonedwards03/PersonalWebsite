import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/courses', label: 'Courses' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-dark-surface-100/95 shadow-elevation-2 sticky top-0 z-50 backdrop-blur-md supports-[backdrop-filter]:bg-dark-surface-100/90">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            to="/"
            className="text-lg md:text-xl lg:text-2xl font-bold text-gradient hover:opacity-80 transition-opacity duration-300 truncate max-w-[160px] md:max-w-[180px] lg:max-w-none"
          >
            Preston Edwards
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-2.5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-dark-elevated-200 text-accent-blue shadow-glow-blue'
                    : 'text-dark-text-secondary hover:text-accent-teal hover:bg-dark-surface-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-3 btn-primary"
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-dark-text-primary hover:text-accent-blue focus:outline-none transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <svg
              className="h-7 w-7 transition-transform duration-300"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
              style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0)' }}
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-custom py-4 space-y-2 bg-dark-surface-200 shadow-elevation-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                isActive(link.path)
                  ? 'bg-dark-elevated-200 text-accent-blue'
                  : 'text-dark-text-secondary hover:bg-dark-surface-300 hover:text-accent-teal'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="block px-4 py-3 rounded-lg bg-accent-blue text-white text-center font-semibold hover:bg-opacity-90 transition-all duration-300"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
