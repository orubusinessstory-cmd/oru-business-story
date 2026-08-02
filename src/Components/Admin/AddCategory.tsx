import { useState } from "react";

function AddCategory() {
  const [form, setForm] = useState({
    name: "",
    slug: "",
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

    alert("Category added successfully.");

    setForm({
      name: "",
      slug: "",
      description: "",
    });
  }

  return (
    <div className="max-w-3xl">

      <h1 className="text-3xl font-bold mb-8">
        Add Category
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >

        <input
          type="text"
          name="name"
          placeholder="Category Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <input
          type="text"
          name="slug"
          placeholder="Category Slug"
          value={form.slug}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <textarea
          name="description"
          rows={6}
          placeholder="Category Description"
          value={form.description}
          onChange={handleChange}
          className="w-full border rounded-xl p-4"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Save Category
        </button>

      </form>

    </div>
  );
}

export default AddCategory;