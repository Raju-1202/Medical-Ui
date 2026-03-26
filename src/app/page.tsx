import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col flex-grow bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-teal-50 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
                Your Journey to <span className="text-teal-600 block sm:inline">Better Health</span> Starts Here
              </h1>
              <p className="mt-4 text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Experience world-class healthcare with a personal touch. Our expert team is dedicated to providing comprehensive care tailored to your unique needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/book-slot" className="rounded-full bg-teal-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-600/30 hover:bg-teal-700 hover:-translate-y-0.5 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600">
                  Book an Appointment
                </Link>
                <Link href="/about-us" className="rounded-full bg-white px-8 py-3.5 text-base font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-all">
                  Meet Our Experts
                </Link>
              </div>
            </div>
            <div className="relative mt-12 lg:mt-0 flex justify-center">
               <div className="w-full max-w-lg aspect-square bg-teal-200 rounded-full blur-3xl opacity-50 absolute mix-blend-multiply animate-pulse"></div>
               <div className="w-full max-w-lg aspect-square bg-sky-200 rounded-full blur-3xl opacity-50 absolute -mr-48 mix-blend-multiply"></div>
               {/* Decorative placeholder for stunning image */}
               <div className="relative w-full max-w-md aspect-[4/5] bg-gradient-to-br from-teal-500 to-sky-400 rounded-2xl shadow-2xl flex items-center justify-center text-white overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-500">
                 <div className="absolute inset-0 bg-black/10"></div>
                 <div className="text-center relative z-10 p-8">
                   <svg className="w-16 h-16 mx-auto mb-4 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                   </svg>
                   <p className="text-2xl font-bold font-serif italic">"Health is a state of body. Wellness is a state of being."</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl text-teal-600">Our Services</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Comprehensive healthcare solutions designed around you and your family's needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Primary Care', desc: 'Routine check-ups and preventative care.', icon: '🩺' },
              { title: 'Specialized Medicine', desc: 'Expert treatment for complex conditions.', icon: '🧬' },
              { title: 'Telehealth', desc: 'Consult with doctors from the comfort of home.', icon: '💻' }
            ].map((service, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-8 hover:bg-teal-50 transition-colors border border-gray-100 hover:border-teal-100 cursor-pointer shadow-sm hover:shadow-md group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
