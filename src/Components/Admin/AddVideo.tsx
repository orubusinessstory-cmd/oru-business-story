import { useState } from "react";

function AddVideo() {
  const [form, setForm] = useState({
    title: "",
    youtube_url: "",
    thumbnail: "",
    description: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    alert("Video added successfully.");

    setForm({
      title: "",
      youtube_url: "",
      thumbnail: "",
      description: "",
    });
  }

  return (
    <div className="max-w-4xl">

      <h1 className="text-3xl font-bold mb-8">
        Add YouTube Video
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >

        <input
          type="text"
          name="title"
          placeholder="Video Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <input
          type="url"
          name="youtube_url"
          placeholder="YouTube URL"
          value={form.youtube_url}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <input
          type="text"
          name="thumbnail"
          placeholder="Thumbnail URL"
          value={form.thumbnail}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <textarea
          name="description"
          rows={6}
          placeholder="Video Description"
          value={form.description}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <button
          type="submit"
          className="bg-red-600 text-white px-8 py-3 rounded-xl hover:bg-red-700 transition"
        >
          Save Video
        </button>

      </form>

    </div>
  );
}

export default AddVideo;