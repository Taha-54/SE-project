'use client';

import Link from 'next/link';
import Button from '@/components/Button';

export default function HomePage() {
  return (
    <>
      {/* Hero Header - Template style */}
      <section
        className="relative min-h-[60vh] md:min-h-[70vh] flex flex-col justify-end bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900"
        style={{ backgroundImage: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}
      >
        <div className="px-4 md:px-[15%] pb-12">
          <h2
            className="text-white text-4xl md:text-6xl font-extrabold mb-3 w-fit px-4 md:px-6 py-2 md:py-4"
            style={{ backgroundColor: '#FBA442' }}
          >
            Find Verified Hostels
          </h2>
          <h3
            className="text-primary-500 uppercase text-lg md:text-2xl font-medium w-fit px-6 md:px-8 py-2 md:py-3"
            style={{ backgroundColor: 'white' }}
          >
            Safe & Inspected Listings
          </h3>
        </div>
      </section>

      {/* Features - Dream Home style */}
      <section className="w-full flex flex-col items-center mt-16 md:mt-24">
        <h3 className="text-2xl md:text-3xl font-normal text-center mb-12 max-w-2xl mx-auto">
          All the more reasons to choose HostelHero for your student life
        </h3>
        <div className="w-[90%] max-w-6xl flex flex-col md:flex-row justify-between items-center gap-8 mb-12 px-4">
          <div className="flex flex-row items-center max-w-[380px]">
            <div className="text-4xl mr-4">🛡️</div>
            <div>
              <p className="font-bold text-xl">Safety Score</p>
              <p className="text-sm text-slate-600">
                Each hostel gets a rating: Safe, Moderate, or Risky — based on CCTV,
                security guard, and more. Parents can trust this.
              </p>
            </div>
          </div>
          <div className="flex flex-row items-center max-w-[380px]">
            <div className="text-4xl mr-4">🍱</div>
            <div>
              <p className="font-bold text-xl">Maa k Hath ka Khana</p>
              <p className="text-sm text-slate-600">
                Local home-cooked food providers with hygiene scores and delivery
                timing. Say goodbye to bad mess food.
              </p>
            </div>
          </div>
          <div className="flex flex-row items-center max-w-[380px]">
            <div className="text-4xl mr-4">✅</div>
            <div>
              <p className="font-bold text-xl">Verified Listings</p>
              <p className="text-sm text-slate-600">
                Physically inspected hostels with real photos and WhatsApp contact.
                No more random Facebook listings.
              </p>
            </div>
          </div>
        </div>
        <Button href="/hostels">Browse Hostels</Button>
      </section>

      {/* About - Template style */}
      <section className="grid grid-cols-1 md:grid-cols-6 gap-8 my-24 px-4 md:px-24 items-center max-w-7xl mx-auto">
        <div className="md:col-span-4">
          <h3 className="uppercase text-4xl md:text-5xl font-normal mb-5">About HostelHero</h3>
          <p className="text-base mb-5 text-slate-600">
            HostelHero PK is an all-in-one smart hostel ecosystem for Pakistani students.
            We help you find verified hostels, match compatible roommates, and access
            healthy home-cooked food. It&apos;s not just accommodation — it&apos;s your
            complete hostel lifestyle platform.
          </p>
          <Button href="/hostels">Learn More</Button>
        </div>
        <div className="md:col-span-2 hidden md:block">
          <div className="h-64 bg-slate-200 rounded-lg flex items-center justify-center text-slate-500">
            HostelHero
          </div>
        </div>
      </section>

      {/* CTA - Service section style */}
      <section className="bg-primary-500 text-white py-20 px-4 md:px-24">
        <div className="max-w-4xl mx-auto">
          <h3 className="uppercase text-3xl md:text-5xl font-extrabold mb-2">
            Our Services
          </h3>
          <h4 className="text-lg md:text-xl font-normal mb-5">
            We help students find safe accommodation and healthy food.
          </h4>
          <p className="text-sm mb-5 leading-relaxed text-white/95">
            Verified hostel listings, safety scores, room management, reviews,
            food marketplace, and more. Focus area: H-13 Islamabad, University Road
            Peshawar — expanding to more cities.
          </p>
          <Button href="/register" variant="white">
            Get Started
          </Button>
        </div>
      </section>
    </>
  );
}
