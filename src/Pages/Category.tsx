import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { supabase } from "../lib/supabase";

type Business = {
  id: number;
  title: string;
  slug: string;
  category: string;
  image_url: string;
};

function Category() {
  const { slug } = useParams();

  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategory() {
      const { data, error } = await supabase
        .from("businesses")
        .select("id,title,slug,category,image_url")
        .eq("category", slug)
        .order("id", { ascending: false });

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      setBusinesses(data || []);
      setLoading(false);
    }

    fetchCategory();
  }, [slug]);

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-16">

        <div className="mb-12">
          <h1 className="text-5xl font-bold capitalize">
            {slug?.replace("-", " ")}
          </h1>

          <p className="mt-4 text-gray-600">
            Browse all business guides in this category.
          </p>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {businesses.map((business) => (
              <div
                key={business.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <img
                  src={business.image_url}
                  alt={business.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">

                  <span className="text-sm font-semibold text-blue-600">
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
        )}

      </main>

      <Footer />
    </>
  );
}

export default Category;