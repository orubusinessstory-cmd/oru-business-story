import { Play } from "lucide-react";

type Video = {
  id: number;
  title: string;
  thumbnail: string;
  url: string;
};

const videos: Video[] = [
  {
    id: 1,
    title: "Top 10 Small Business Ideas",
    thumbnail:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200",
    url: "https://www.youtube.com/",
  },
  {
    id: 2,
    title: "Manufacturing Business Guide",
    thumbnail:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200",
    url: "https://www.youtube.com/",
  },
  {
    id: 3,
    title: "Startup Success Story",
    thumbnail:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200",
    url: "https://www.youtube.com/",
  },
];

function YouTubeSection() {
  return (
    <section className="py-16 bg-red-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Latest YouTube Videos
          </h2>

          <p className="mt-4 text-gray-600">
            Watch our latest business guides and success stories.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {videos.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition"
            >
              <div className="relative">

                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-56 object-cover"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="bg-red-600 rounded-full p-4 text-white">
                    <Play size={32} fill="white" />
                  </div>
                </div>

              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold">
                  {video.title}
                </h3>
              </div>

            </a>
          ))}

        </div>

      </div>
    </section>
  );
}

export default YouTubeSection;