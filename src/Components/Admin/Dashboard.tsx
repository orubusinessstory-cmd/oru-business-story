import {
  Briefcase,
  Folder,
  Video,
  Eye,
} from "lucide-react";

function Dashboard() {
  const stats = [
    {
      title: "Businesses",
      value: "0",
      icon: <Briefcase size={28} />,
      color: "bg-blue-600",
    },
    {
      title: "Categories",
      value: "0",
      icon: <Folder size={28} />,
      color: "bg-green-600",
    },
    {
      title: "Videos",
      value: "0",
      icon: <Video size={28} />,
      color: "bg-red-600",
    },
    {
      title: "Total Views",
      value: "0",
      icon: <Eye size={28} />,
      color: "bg-purple-600",
    },
  ];

  return (
    <div>

      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to Oru Business Story Admin Panel.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500">
                  {item.title}
                </p>

                <h2 className="text-4xl font-bold mt-2">
                  {item.value}
                </h2>
              </div>

              <div
                className={`${item.color} text-white p-4 rounded-xl`}
              >
                {item.icon}
              </div>

            </div>
          </div>
        ))}

      </div>

      <div className="mt-10 bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-4">
          Recent Activity
        </h2>

        <p className="text-gray-500">
          No recent activity available.
        </p>
      </div>

    </div>
  );
}

export default Dashboard;