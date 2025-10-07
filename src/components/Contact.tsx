import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", company: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id='contact' className='py-16 md:py-20 lg:py-24 bg-white'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12 md:mb-16'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
            Get In Touch
          </h2>
          <p className='text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4'>
            Ready to start your project? Let's discuss how we can help you
            achieve your goals.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto'>
          {/* Contact Form */}
          <div className='bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 md:p-8 shadow-xl'>
            <h3 className='text-2xl font-bold text-gray-900 mb-6'>
              Send us a message
            </h3>

            {isSubmitted ? (
              <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg'>
                <div className='flex items-center'>
                  <svg
                    className='w-6 h-6 mr-2'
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
                  <span>Thank you! We'll get back to you soon.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='space-y-6'>
                <div>
                  <label
                    htmlFor='name'
                    className='block text-gray-700 font-medium mb-2'
                  >
                    Name *
                  </label>
                  <input
                    type='text'
                    id='name'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
                    placeholder='Your name'
                  />
                </div>

                <div>
                  <label
                    htmlFor='email'
                    className='block text-gray-700 font-medium mb-2'
                  >
                    Email *
                  </label>
                  <input
                    type='email'
                    id='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
                    placeholder='your@email.com'
                  />
                </div>

                <div>
                  <label
                    htmlFor='company'
                    className='block text-gray-700 font-medium mb-2'
                  >
                    Company
                  </label>
                  <input
                    type='text'
                    id='company'
                    name='company'
                    value={formData.company}
                    onChange={handleChange}
                    className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition'
                    placeholder='Your company name'
                  />
                </div>

                <div>
                  <label
                    htmlFor='message'
                    className='block text-gray-700 font-medium mb-2'
                  >
                    Message *
                  </label>
                  <textarea
                    id='message'
                    name='message'
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none'
                    placeholder='Tell us about your project...'
                  />
                </div>

                <button
                  type='submit'
                  className='w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all hover:scale-105'
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div>
            <div className='bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 md:p-8 text-white mb-6 md:mb-8 shadow-xl'>
              <h3 className='text-2xl font-bold mb-6'>Contact Information</h3>
              <div className='space-y-6'>
                <div className='flex items-start'>
                  <svg
                    className='w-6 h-6 mr-4 flex-shrink-0 mt-1'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                    />
                  </svg>
                  <div>
                    <div className='font-semibold mb-1'>Email</div>
                    <a
                      href='mailto:info@kianab.com'
                      className='hover:underline'
                    >
                      info@kianab.com
                    </a>
                  </div>
                </div>

                <div className='flex items-start'>
                  <svg
                    className='w-6 h-6 mr-4 flex-shrink-0 mt-1'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
                    />
                  </svg>
                  <div>
                    <div className='font-semibold mb-1'>Phone</div>
                    <a href='tel:+15551234567' className='hover:underline'>
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className='flex items-start'>
                  <svg
                    className='w-6 h-6 mr-4 flex-shrink-0 mt-1'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
                    />
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
                    />
                  </svg>
                  <div>
                    <div className='font-semibold mb-1'>Address</div>
                    <div>Stockholm, Sweden</div>
                  </div>
                </div>

                <div className='flex items-start'>
                  <svg
                    className='w-6 h-6 mr-4 flex-shrink-0 mt-1'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
                    />
                  </svg>
                  <div>
                    <div className='font-semibold mb-1'>Business Hours</div>
                    <div>Monday - Friday: 9:00 - 18:00</div>
                    <div>Weekend: Closed</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional CTA */}
            <div className='bg-gray-100 rounded-2xl p-6 md:p-8'>
              <h4 className='text-xl font-bold text-gray-900 mb-4'>
                Prefer a quick call?
              </h4>
              <p className='text-gray-600 mb-6'>
                Schedule a free 30-minute consultation to discuss your project
                requirements.
              </p>
              <button className='bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105'>
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
