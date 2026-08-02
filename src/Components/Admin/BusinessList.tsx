import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

function BusinessList() {
  return (
    <div>

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Businesses
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all business guides.
          </p>
        </div>

        <Link
          to="/admin/businesses/add"
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          <Plus size={20} />
          Add Business
        </Link>

      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="text-left p-4">Title</th>
              <th className="text-left p-4">Category</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Actions</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td className="p-4">No businesses found.</td>
              <td className="p-4">-</td>
              <td className="p-4">-</td>
              <td className="p-4">-</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default BusinessList;