import { useState } from "react";

function Settings() {
  const [settings, setSettings] = useState({
    siteName: "Oru Business Story",
    siteDescription:
      "Business Ideas, Startup Stories & Manufacturing Guides",
    adminEmail: "admin@orubusinessstory.com",
    youtubeChannel: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    alert("Settings saved successfully.");
  }

  return (
    <div className="max-w-4xl">

      <h1 className="text-3xl font-bold mb-8">
        Website Settings
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >

        <div>
          <label className="block mb-2 font-semibold">
            Website Name
          </label>

          <input
            type="text"
            name="siteName"
            value={settings.siteName}
            onChange={handleChange}
            className="w-full border rounded-xl p-4"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            Website Description
          </label>

          <textarea
            name="siteDescription"
            rows={4}
            value={settings.siteDescription}
            onChange={handleChange}
            className="w-full border rounded-xl p-4"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            Admin Email
          </label>

          <input
            type="email"
            name="adminEmail"
            value={settings.adminEmail}
            onChange={handleChange}
            className="w-full border rounded-xl p-4"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">
            YouTube Channel URL
          </label>

          <input
            type="url"
            name="youtubeChannel"
            value={settings.youtubeChannel}
            onChange={handleChange}
            className="w-full border rounded-xl p-4"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Save Settings
        </button>

      </form>

    </div>
  );
}

export default Settings;