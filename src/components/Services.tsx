const Services = () => {
  const services = [
    {
      icon: (
        <svg
          className='w-12 h-12'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'
          />
        </svg>
      ),
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications built with the latest technologies for iOS and Android.",
      features: [
        "React Native",
        "Flutter",
        "Native iOS/Android",
        "App Store Optimization",
      ],
    },
    {
      icon: (
        <svg
          className='w-12 h-12'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
          />
        </svg>
      ),
      title: "Web Application Development",
      description:
        "Modern, responsive web applications tailored to your business needs with cutting-edge frameworks.",
      features: [
        "React/Vue/Angular",
        "Node.js Backend",
        "Cloud Deployment",
        "Responsive Design",
      ],
    },
    {
      icon: (
        <svg
          className='w-12 h-12'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01'
          />
        </svg>
      ),
      title: "UI/UX Design",
      description:
        "Beautiful, user-centered designs that create engaging experiences and drive conversions.",
      features: [
        "User Research",
        "Wireframing",
        "Prototyping",
        "Design Systems",
      ],
    },
    {
      icon: (
        <svg
          className='w-12 h-12'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z'
          />
        </svg>
      ),
      title: "Cloud Solutions",
      description:
        "Scalable cloud infrastructure and deployment solutions for your applications.",
      features: ["AWS/Azure/GCP", "DevOps", "CI/CD Pipelines", "Monitoring"],
    },
    {
      icon: (
        <svg
          className='w-12 h-12'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4'
          />
        </svg>
      ),
      title: "Database Design",
      description:
        "Robust database architecture and optimization for high-performance applications.",
      features: [
        "SQL/NoSQL",
        "Data Modeling",
        "Performance Tuning",
        "Migration",
      ],
    },
    {
      icon: (
        <svg
          className='w-12 h-12'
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
      title: "API Development",
      description:
        "RESTful and GraphQL APIs designed for scalability, security, and performance.",
      features: ["REST API", "GraphQL", "Authentication", "Documentation"],
    },
  ];

  return (
    <section id='services' className='py-16 md:py-20 lg:py-24 bg-gray-50'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12 md:mb-16'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
            Our Services
          </h2>
          <p className='text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4'>
            Comprehensive software development services to bring your vision to
            life
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
          {services.map((service, index) => (
            <div
              key={index}
              className='bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group'
            >
              <div className='text-blue-600 mb-4 group-hover:scale-110 transition-transform'>
                {service.icon}
              </div>
              <h3 className='text-2xl font-bold text-gray-900 mb-3'>
                {service.title}
              </h3>
              <p className='text-gray-600 mb-4'>{service.description}</p>
              <ul className='space-y-2'>
                {service.features.map((feature, idx) => (
                  <li key={idx} className='flex items-center text-gray-700'>
                    <svg
                      className='w-5 h-5 text-green-500 mr-2'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M5 13l4 4L19 7'
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
