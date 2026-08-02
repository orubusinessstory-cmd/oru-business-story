import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="max-w-3xl">

          <span className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            India's Business Ideas & Success Stories
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Discover Profitable
            <br />
            Business Ideas
          </h1>

          <p className="mt-6 text-lg text-blue-100 leading-8">
            Explore detailed business guides, investment ideas,
            manufacturing opportunities, startup stories and
            inspiring entrepreneurs from across India.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <Link
              to="/categories"
              className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Explore Categories
            </Link>

            <Link
              to="/featured"
              className="border border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition"
            >
              Featured Guides
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;