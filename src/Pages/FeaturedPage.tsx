import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

function FeaturedPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    async function fetchBusinesses() {
      const { data } = await supabase
        .from("businesses")
        .select("*")
        .eq("featured", true)
        .order("id", { ascending: false });

      setBusinesses(data || []);
    }

    fetchBusinesses();
  }, []);

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold mb-8">
          Featured Business Guides
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {businesses.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >

              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-6">

                <span className="text-blue-600 text-sm">
                  {item.category}
                </span>

                <h2 className="text-2xl font-bold mt-2">
                  {item.title}
                </h2>

                <Link
                  to={`/business/${item.slug}`}
                  className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                  Read More →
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

export default FeaturedPage;