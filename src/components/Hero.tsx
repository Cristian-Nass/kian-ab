const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id='home'
      className='relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 pt-16'
    >
      {/* Animated Background */}
      <div className='absolute inset-0 opacity-20'>
        <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob'></div>
        <div className='absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000'></div>
        <div className='absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000'></div>
      </div>

      <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12'>
        <div className='text-center'>
          <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in'>
            Transform Your Ideas Into
            <span className='block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent'>
              Digital Reality
            </span>
          </h1>
          <div className='flex justify-center'>
            <p className='text-xl md:text-2xl text-gray-300 max-w-3xl animate-fade-in-up pt-2 pb-4'>
              We build innovative apps and create stunning web applications that
              drive your business forward
            </p>
          </div>
          <div className='flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-200'>
            <button
              onClick={() => scrollToSection("products")}
              className='bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all hover:scale-105'
            >
              Explore Our Products
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className='bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold border-2 border-white/30 hover:bg-white/20 transition-all hover:scale-105'
            >
              Get Started
            </button>
          </div>

          {/* Stats */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-12 md:mt-16 lg:mt-20 animate-fade-in-up animation-delay-400'>
            <div className='text-center'>
              <div className='text-3xl md:text-4xl font-bold text-white mb-2'>
                100+
              </div>
              <div className='text-sm md:text-base text-gray-300'>
                Projects Delivered
              </div>
            </div>
            <div className='text-center'>
              <div className='text-3xl md:text-4xl font-bold text-white mb-2'>
                50+
              </div>
              <div className='text-sm md:text-base text-gray-300'>
                Happy Clients
              </div>
            </div>
            <div className='text-center'>
              <div className='text-3xl md:text-4xl font-bold text-white mb-2'>
                5+
              </div>
              <div className='text-sm md:text-base text-gray-300'>
                Years Experience
              </div>
            </div>
            <div className='text-center'>
              <div className='text-3xl md:text-4xl font-bold text-white mb-2'>
                10+
              </div>
              <div className='text-sm md:text-base text-gray-300'>
                Expert Team
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce'>
        <svg
          className='w-6 h-6 text-white'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M19 14l-7 7m0 0l-7-7m7 7V3'
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
