import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="grid grid-cols-1 md:grid-cols-6 gap-8 mt-16 mb-16 px-6 md:px-24">
      <div className="md:col-span-2">
        <Link href="/" className="text-primary-500 uppercase font-extrabold text-xl">
          <span className="font-extrabold">Hostel</span>{' '}
          <span className="font-medium">Hero</span>
        </Link>
        <p className="text-sm mt-4 leading-relaxed max-w-xs">
          HostelHero PK helps students find verified, safe hostels, match compatible
          roommates, and access healthy home-cooked food — your complete hostel
          lifestyle platform.
        </p>
      </div>

      <div>
        <h4 className="text-primary-500 font-bold text-xl mb-2">Quick Links</h4>
        <div className="flex flex-col gap-2 text-base">
          <Link href="/hostels" className="hover:text-primary-500">Hostels</Link>
          <Link href="/food" className="hover:text-primary-500">Food</Link>
          <Link href="/register" className="hover:text-primary-500">Register</Link>
          <Link href="/login" className="hover:text-primary-500">Sign In</Link>
        </div>
      </div>

      <div>
        <h4 className="text-primary-500 font-bold text-xl mb-2">Contact</h4>
        <p className="text-base">Pakistan</p>
        <p className="text-base">support@hostelhero.pk</p>
      </div>
    </footer>
  );
}
