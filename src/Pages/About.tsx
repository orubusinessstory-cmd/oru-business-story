import Header from "../Components/Header";
import Footer from "../Components/Footer";

function About() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-16">

        <div className="max-w-4xl mx-auto">

          <h1 className="text-5xl font-bold mb-8">
            About Oru Business Story
          </h1>

          <p className="text-lg text-gray-700 leading-8 mb-6">
            Oru Business Story is a platform dedicated to helping
            entrepreneurs, students and business enthusiasts discover
            profitable business ideas, startup opportunities and inspiring
            success stories.
          </p>

          <p className="text-lg text-gray-700 leading-8 mb-6">
            Our mission is to provide practical business guides,
            manufacturing ideas, franchise opportunities and real-world
            entrepreneurial knowledge in a simple and easy-to-understand
            format.
          </p>

          <p className="text-lg text-gray-700 leading-8">
            We continuously publish high-quality articles and videos to help
            people start and grow successful businesses.
          </p>

        </div>

      </main>

      <Footer />
    </>
  );
}

export default About;