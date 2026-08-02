import { Link } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const categories = [
  {
    id: 1,
    name: "Manufacturing",
    slug: "manufacturing",
    icon: "🏭",
    description: "Manufacturing business ideas and factory projects.",
  },
  {
    id: 2,
    name: "Food Business",
    slug: "food-business",
    icon: "🍔",
    description: "Restaurant, bakery, catering and food startup ideas.",
  },
  {
    id: 3,
    name: "Retail",
    slug: "retail",
    icon: "🛍️",
    description: "Retail shop and trading business opportunities.",
  },
  {
    id: 4,
    name: "Agriculture",
    slug: "agriculture",
    icon: "🌾",
    description: "Agriculture, farming and agro-based businesses.",
  },
  {
    id: 5,
    name: "Online Business",
    slug: "online-business",
    icon: "💻",
    description: "Online income and digital business ideas.",
  },
  {
    id: 6,
    name: "Startup",
    slug: "startup",
    icon: "🚀",
    description: "Innovative startup ideas and entrepreneur stories.",
  },
];

function Categories() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold">
            Business Categories
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Explore business ideas by category.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition"
            >
              <div className="text-5xl mb-5">
                {category.icon}
              </div>

              <h2 className="text-2xl font-bold">
                {category.name}
              </h2>

              <p className="mt-3 text-gray-600">
                {category.description}
              </p>
            </Link>
          ))}

        </div>

      </main>

      <Footer />
    </>
  );
}

export default Categories;