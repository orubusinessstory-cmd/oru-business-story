import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

type Business = {
  id: number;
  title: string;
  slug: string;
  category: string;
  image_url: string;
};

function FeaturedGuides() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      const { data, error } = await supabase
        .from("businesses")
        .select("id,title,slug,category,image_url")
        .limit(4);

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      setBusinesses(data || []);
      setLoading(false);
    }

    fetchFeatured();
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-bold">
            Featured Business Guides
          </h2>

          <Link
            to="/featured"
            className="text-blue-600 font-semibold"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {businesses.map((business) => (

              <div
                key={business.id}
                className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
              >

                <img
                  src={business.image_url}
                  alt={business.title}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">

                  <p className="text-sm text-blue-600 font-semibold">
                    {business.category}
                  </p>

                  <h3 className="text-xl font-bold mt-2">
                    {business.title}
                  </h3>

                  <Link
                    to={`/business/${business.slug}`}
                    className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Read More
                  </Link>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default FeaturedGuides;