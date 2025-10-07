const Products = () => {
  const products = [
    {
      name: "TaskMaster Pro",
      category: "Productivity",
      description:
        "Advanced project management and task tracking application with real-time collaboration features.",
      image: "🚀",
      features: [
        "Team Collaboration",
        "Time Tracking",
        "Analytics Dashboard",
        "Mobile & Web",
      ],
      price: "From $29/month",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "DataViz Analytics",
      category: "Business Intelligence",
      description:
        "Transform your data into actionable insights with powerful visualization and reporting tools.",
      image: "📊",
      features: [
        "Custom Dashboards",
        "Real-time Data",
        "AI-Powered Insights",
        "Export Reports",
      ],
      price: "From $49/month",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "SecureAuth Suite",
      category: "Security",
      description:
        "Enterprise-grade authentication and authorization solution for modern applications.",
      image: "🔐",
      features: [
        "Multi-factor Auth",
        "SSO Integration",
        "Audit Logs",
        "Compliance Ready",
      ],
      price: "From $99/month",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "CloudSync Storage",
      category: "Cloud Storage",
      description:
        "Secure, fast, and reliable cloud storage solution with advanced file sharing capabilities.",
      image: "☁️",
      features: [
        "End-to-end Encryption",
        "File Versioning",
        "Team Sharing",
        "API Access",
      ],
      price: "From $19/month",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section id='products' className='py-16 md:py-20 lg:py-24 bg-white'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12 md:mb-16'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
            Our Products
          </h2>
          <p className='text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4'>
            Ready-to-use software solutions designed to streamline your workflow
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8'>
          {products.map((product, index) => (
            <div
              key={index}
              className='bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200'
            >
              <div className='flex items-start justify-between mb-6'>
                <div>
                  <span className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>
                    {product.category}
                  </span>
                  <h3 className='text-3xl font-bold text-gray-900 mt-1'>
                    {product.name}
                  </h3>
                </div>
                <div className='text-6xl'>{product.image}</div>
              </div>

              <p className='text-gray-600 mb-6'>{product.description}</p>

              <div className='mb-6'>
                <h4 className='font-semibold text-gray-900 mb-3'>
                  Key Features:
                </h4>
                <div className='grid grid-cols-2 gap-2'>
                  {product.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className='flex items-center text-gray-700 text-sm'
                    >
                      <svg
                        className='w-4 h-4 text-green-500 mr-2 flex-shrink-0'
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
                    </div>
                  ))}
                </div>
              </div>

              <div className='flex items-center justify-between'>
                <div>
                  <div className='text-sm text-gray-500'>Starting at</div>
                  <div className='text-2xl font-bold text-gray-900'>
                    {product.price}
                  </div>
                </div>
                <button
                  className={`bg-gradient-to-r ${product.color} text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105`}
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Solutions CTA */}
        <div className='mt-12 md:mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white'>
          <h3 className='text-2xl md:text-3xl font-bold mb-4'>
            Need a Custom Solution?
          </h3>
          <p className='text-lg md:text-xl mb-6 max-w-2xl mx-auto px-4'>
            We specialize in building tailored applications that perfectly fit
            your unique business requirements.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className='bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all hover:scale-105'
          >
            Let's Talk About Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
