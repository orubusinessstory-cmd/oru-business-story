import Header from "../Components/Header";
import Hero from "../Components/Hero";
import CategoryGrid from "../Components/CategoryGrid";
import FeaturedGuides from "../Components/FeaturedGuides";
import LatestArticles from "../Components/LatestArticles";
import YouTubeSection from "../Components/YouTubeSection";
import Footer from "../Components/Footer";

function Home() {
  return (
    <>
      <Header />

      <main>

        <Hero />

        <CategoryGrid />

        <FeaturedGuides />

        <LatestArticles />

        <YouTubeSection />

      </main>

      <Footer />
    </>
  );
}

export default Home;