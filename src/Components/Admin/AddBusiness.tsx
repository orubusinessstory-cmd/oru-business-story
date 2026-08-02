import { useState } from "react";

function AddBusiness() {
  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "",
    image_url: "",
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

    alert("Business saved successfully.");

    setForm({
      title: "",
      slug: "",
      category: "",
      image_url: "",
      description: "",
    });
  }

  return (
    <div className="max-w-4xl">

      <h1 className="text-3xl font-bold mb-8">
        Add Business
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >

        <input
          type="text"
          name="title"
          placeholder="Business Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <input
          type="text"
          name="slug"
          placeholder="Slug"
          value={form.slug}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <input
          type="text"
          name="image_url"
          placeholder="Image URL"
          value={form.image_url}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <textarea
          name="description"
          rows={8}
          placeholder="Business Description"
          value={form.description}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Save Business
        </button>

      </form>

    </div>
  );
}

export default AddBusiness;