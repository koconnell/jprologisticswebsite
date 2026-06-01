import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Moving Freight Smarter Across the{' '}
              <span className="text-brand-red">United States</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              J Pro Logistics is a trusted trucking brokerage backed by over 11 years of
              carrier experience. We connect shippers with reliable capacity—on time,
              every mile.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-brand-red text-white px-8 py-3 rounded font-semibold hover:bg-red-700 transition-colors duration-200"
              >
                Get a Quote
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center border border-white/30 text-white px-8 py-3 rounded font-semibold hover:bg-white/10 transition-colors duration-200"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="bg-brand-light py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-navy text-center mb-12">
            Why Choose J Pro Logistics?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="text-brand-red text-3xl mb-4">🚛</div>
              <h3 className="text-xl font-semibold text-brand-navy mb-2">
                Carrier-Backed Expertise
              </h3>
              <p className="text-brand-gray text-sm leading-relaxed">
                Over 11 years of hands-on carrier experience means we understand freight
                from the driver&apos;s seat—not just a desk.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="text-brand-red text-3xl mb-4">📍</div>
              <h3 className="text-xl font-semibold text-brand-navy mb-2">
                Nationwide Coverage
              </h3>
              <p className="text-brand-gray text-sm leading-relaxed">
                From dry van to specialized loads, we broker freight across the US with
                vetted carriers you can count on.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="text-brand-red text-3xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold text-brand-navy mb-2">
                Personal Service
              </h3>
              <p className="text-brand-gray text-sm leading-relaxed">
                Real people, real accountability. You get a dedicated team—not a call
                center queue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-brand-navy mb-4">
            Ready to Move Your Freight?
          </h2>
          <p className="text-brand-gray max-w-xl mx-auto mb-8">
            Whether you&apos;re a shipper looking for capacity or a carrier seeking
            consistent loads, we&apos;re here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-brand-red text-white px-8 py-3 rounded font-semibold hover:bg-red-700 transition-colors duration-200"
            >
              Request a Quote
            </Link>
            <Link
              href="/carriers"
              className="inline-flex items-center justify-center bg-brand-navy text-white px-8 py-3 rounded font-semibold hover:bg-brand-navy/90 transition-colors duration-200"
            >
              Carrier Sign-Up
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
