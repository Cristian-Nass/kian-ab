import { useState, useEffect } from "react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className='container mx-auto px-4 sm:px-6 lg:px-8 py-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center space-x-2'>
            <div className='w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center'>
              <span className='text-white font-bold text-xl'>K</span>
            </div>
            <span
              className={`text-xl font-bold ${
                isScrolled ? "text-gray-900" : "text-white"
              }`}
            >
              Kian AB
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center space-x-8'>
            <button
              onClick={() => scrollToSection("home")}
              className={`hover:text-blue-600 transition-colors ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className={`hover:text-blue-600 transition-colors ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className={`hover:text-blue-600 transition-colors ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Products
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className={`hover:text-blue-600 transition-colors ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className='bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all hover:scale-105'
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className='md:hidden'
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className={`w-6 h-6 ${
                isScrolled ? "text-gray-900" : "text-white"
              }`}
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M6 18L18 6M6 6l12 12'
                />
              ) : (
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M4 6h16M4 12h16M4 18h16'
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className='md:hidden mt-4 bg-white rounded-lg shadow-xl'>
            <div className='flex flex-col space-y-2 p-4'>
              <button
                onClick={() => scrollToSection("home")}
                className='text-gray-700 hover:text-blue-600 text-left py-2'
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className='text-gray-700 hover:text-blue-600 text-left py-2'
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("products")}
                className='text-gray-700 hover:text-blue-600 text-left py-2'
              >
                Products
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className='text-gray-700 hover:text-blue-600 text-left py-2'
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className='bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full text-left mt-2'
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
