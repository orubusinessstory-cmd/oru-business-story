import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { supabase } from "../lib/supabase";

type Business = {
  id: number;
  title: string;
  category: string;
  image_url: string;
  description: string;
};

function BusinessDetails() {
  const { slug } = useParams();

  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBusiness() {
      const { data, error } = await supabase
        .from("businesses")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) {
        console.error(error);
        setLoading(false);
        return;
      }

      setBusiness(data);
      setLoading(false);
    }

    fetchBusiness();
  }, [slug]);

  if (loading) {
    return <p className="text-center py-20">Loading...</p>;
  }

  if (!business) {
    return <p className="text-center py-20">Business not found.</p>;
  }

  return (
    <>
      <Header />

      <main className="max-w-5xl mx-auto px-6 py-16">

        <img
          src={business.image_url}
          alt={business.title}
          className="w-full h-96 object-cover rounded-2xl mb-10"
        />

        <span className="text-blue-600 font-semibold">
          {business.category}
        </span>

        <h1 className="text-5xl font-bold mt-4 mb-8">
          {business.title}
        </h1>

        <article className="prose prose-lg max-w-none">
          <p>{business.description}</p>
        </article>

      </main>

      <Footer />
    </>
  );
}

export default BusinessDetails;