export default function AboutUs() {
  return (
    <div className="bg-white py-24 sm:py-32 flex-grow">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-teal-600">Our Story</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Dedicated to your well-being
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Vitalia Health was founded with a singular mission: to make premium, patient-centered healthcare accessible. We believe that health is not just the absence of disease, but a holistic state of physical, mental, and emotional thriving.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <div className="grid grid-cols-1 gap-y-10 gap-x-8 lg:grid-cols-2">
            <div className="relative pl-16">
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600">
                <span className="text-white text-xl">🏥</span>
              </div>
              <h3 className="text-xl font-semibold leading-7 text-gray-900">Modern Facilities</h3>
              <p className="mt-2 text-base leading-7 text-gray-600">State-of-the-art medical equipment ensuring accurate diagnostics and effective treatments.</p>
            </div>
            <div className="relative pl-16">
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600">
                <span className="text-white text-xl">👨‍⚕️</span>
              </div>
              <h3 className="text-xl font-semibold leading-7 text-gray-900">Expert Team</h3>
              <p className="mt-2 text-base leading-7 text-gray-600">Compassionate, board-certified professionals dedicated to collaborative patient care.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
