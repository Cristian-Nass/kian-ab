const About = () => {
  const values = [
    {
      icon: (
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
          />
        </svg>
      ),
      title: "Innovation",
      description:
        "We stay ahead of technology trends to deliver cutting-edge solutions.",
    },
    {
      icon: (
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
          />
        </svg>
      ),
      title: "Quality",
      description:
        "We maintain the highest standards in code quality and user experience.",
    },
    {
      icon: (
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
          />
        </svg>
      ),
      title: "Collaboration",
      description:
        "We work closely with clients to ensure their vision becomes reality.",
    },
    {
      icon: (
        <svg
          className='w-8 h-8'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M13 10V3L4 14h7v7l9-11h-7z'
          />
        </svg>
      ),
      title: "Speed",
      description:
        "Fast delivery without compromising on quality or functionality.",
    },
  ];

  const techStack = [
    { name: "React", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Node.js", category: "Backend" },
    { name: "Python", category: "Backend" },
    { name: "AWS", category: "Cloud" },
    { name: "Docker", category: "DevOps" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
  ];

  return (
    <section
      id='about'
      className='py-16 md:py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50'
    >
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12 md:mb-16'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
            About Us
          </h2>
          <p className='text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4'>
            Building the future, one application at a time
          </p>
        </div>

        {/* Story */}
        <div className='max-w-4xl mx-auto mb-12 md:mb-16 lg:mb-20'>
          <div className='bg-white rounded-2xl p-6 md:p-10 lg:p-12 shadow-xl'>
            <h3 className='text-3xl font-bold text-gray-900 mb-6'>Our Story</h3>
            <p className='text-lg text-gray-700 mb-4'>
              Founded by passionate developers with a vision to transform how
              businesses leverage technology, Kian AB has grown into a trusted
              partner for companies seeking innovative software solutions.
            </p>
            <p className='text-lg text-gray-700 mb-4'>
              We combine deep technical expertise with a keen understanding of
              business needs to deliver applications that not only work
              flawlessly but also drive real business value.
            </p>
            <p className='text-lg text-gray-700'>
              Whether you're a startup looking to build your MVP or an
              enterprise seeking to modernize your systems, we have the
              expertise and dedication to make your project a success.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className='mb-12 md:mb-16 lg:mb-20'>
          <h3 className='text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 md:mb-12'>
            Our Values
          </h3>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {values.map((value, index) => (
              <div
                key={index}
                className='bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center'
              >
                <div className='inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full text-white mb-4'>
                  {value.icon}
                </div>
                <h4 className='text-xl font-bold text-gray-900 mb-2'>
                  {value.title}
                </h4>
                <p className='text-gray-600'>{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className='max-w-4xl mx-auto'>
          <h3 className='text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 md:mb-12'>
            Technologies We Use
          </h3>
          <div className='bg-white rounded-2xl p-6 md:p-8 shadow-xl'>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
              {techStack.map((tech, index) => (
                <div
                  key={index}
                  className='text-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 transition-colors'
                >
                  <div className='font-bold text-gray-900 mb-1'>
                    {tech.name}
                  </div>
                  <div className='text-sm text-gray-500'>{tech.category}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
