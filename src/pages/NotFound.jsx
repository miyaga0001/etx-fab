import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="bg-navy">
      <section className="bg-navy-deep text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Page not found</h1>
          <p className="text-gray-300 text-lg mb-8">
            We couldn&apos;t find that page. It may have moved.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="bg-red hover:bg-red-bright text-white font-semibold py-3 px-6 rounded transition-colors text-sm"
            >
              Back to home
            </Link>
            <Link
              to="/quote"
              className="border border-white/20 hover:border-white/40 text-white font-semibold py-3 px-6 rounded transition-colors text-sm"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
