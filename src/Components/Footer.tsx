import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid gap-10 md:grid-cols-4">

          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              Oru Business Story
            </h2>

            <p className="mt-4 text-gray-300 leading-7">
              Business ideas, startup guides, manufacturing opportunities
              and inspiring entrepreneur success stories.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/categories" className="hover:text-white">
                  Categories
                </Link>
              </li>

              <li>
                <Link to="/featured" className="hover:text-white">
                  Featured
                </Link>
              </li>

              <li>
                <Link to="/search" className="hover:text-white">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>

              <li>
                <Link to="/admin" className="hover:text-white">
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              Contact
            </h3>

            <p className="text-gray-300">
              Email:
            </p>

            <p className="mt-2">
              contact@orubusinessstory.com
            </p>

            <p className="mt-4 text-gray-300">
              Follow us for the latest business updates.
            </p>
          </div>

        </div>

        <div className="border-t border-slate-700 mt-10 pt-6 text-center text-gray-400">
          © {year} Oru Business Story. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;