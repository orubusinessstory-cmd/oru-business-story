import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

type Article = {
  id: number;
  title: string;
  slug: string;
  category: string;
  image_url: string;
};

function LatestArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLatest() {
      const { data, error } = await supabase
        .from("businesses")
        .select("id, title, slug, category, image_url")
        .order("id", { ascending: false })
        .limit(6);

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      setArticles(data || []);
      setLoading(false);
    }

    fetchLatest();
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-bold">
            Latest Articles
          </h2>

          <Link
            to="/search"
            className="text-blue-600 font-semibold"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full h-52 object-cover"
                />

                <div className="p-6">
                  <span className="text-sm font-semibold text-blue-600">
                    {article.category}
                  </span>

                  <h3 className="text-2xl font-bold mt-3">
                    {article.title}
                  </h3>

                  <Link
                    to={`/business/${article.slug}`}
                    className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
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

export default LatestArticles;