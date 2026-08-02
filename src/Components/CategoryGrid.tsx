import { Link } from "react-router-dom";

const categories = [
  {
    id: 1,
    name: "Manufacturing",
    slug: "manufacturing",
    icon: "🏭",
    color: "bg-blue-100",
  },
  {
    id: 2,
    name: "Food Business",
    slug: "food-business",
    icon: "🍔",
    color: "bg-red-100",
  },
  {
    id: 3,
    name: "Retail",
    slug: "retail",
    icon: "🛍️",
    color: "bg-green-100",
  },
  {
    id: 4,
    name: "Agriculture",
    slug: "agriculture",
    icon: "🌾",
    color: "bg-yellow-100",
  },
  {
    id: 5,
    name: "Online Business",
    slug: "online-business",
    icon: "💻",
    color: "bg-purple-100",
  },
  {
    id: 6,
    name: "Franchise",
    slug: "franchise",
    icon: "🏢",
    color: "bg-pink-100",
  },
  {
    id: 7,
    name: "Small Business",
    slug: "small-business",
    icon: "💼",
    color: "bg-orange-100",
  },
  {
    id: 8,
    name: "Startup",
    slug: "startup",
    icon: "🚀",
    color: "bg-cyan-100",
  },
];

function CategoryGrid() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Browse Categories
          </h2>

          <p className="mt-4 text-gray-600">
            Explore business ideas by category.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className={`${category.color} rounded-2xl p-8 text-center shadow hover:shadow-lg transition duration-300`}
            >
              <div className="text-5xl mb-4">
                {category.icon}
              </div>

              <h3 className="text-xl font-bold">
                {category.name}
              </h3>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CategoryGrid;