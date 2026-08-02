import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";
import { supabase } from "../lib/supabase";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

type Business = {
  id: number;
  title: string;
  slug: string;
  category: string;
  image_url: string;
};

function Search() {
  const [query, setQuery] = useState("");
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [filtered, setFiltered] = useState<Business[]>([]);

  useEffect(() => {
    async function fetchBusinesses() {
      const { data, error } = await supabase
        .from("businesses")
        .select("id,title,slug,category,image_url")
        .order("id", { ascending: false });

      if (error) {
        console.error(error);
        return;
      }

      setBusinesses(data || []);
      setFiltered(data || []);
    }

    fetchBusinesses();
  }, []);

  useEffect(() => {
    const result = businesses.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
    );

    setFiltered(result);
  }, [query, businesses]);

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-16">

        <h1 className="text-5xl font-bold text-center mb-10">
          Search Business Guides
        </h1>

        <div className="relative max-w-2xl mx-auto mb-12">

          <SearchIcon
            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
            size={22}
          />

          <input
            type="text"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border rounded-full py-4 pl-14 pr-6 text-lg shadow"
          />

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {filtered.map((business) => (
            <div
              key={business.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <img
                src={business.image_url}
                alt={business.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-6">

                <span className="text-blue-600 font-semibold text-sm">
                  {business.category}
                </span>

                <h2 className="text-2xl font-bold mt-3">
                  {business.title}
                </h2>

                <Link
                  to={`/business/${business.slug}`}
                  className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Read More
                </Link>

              </div>

            </div>
          ))}

        </div>

      </main>

      <Footer />
    </>
  );
}

export default Search;