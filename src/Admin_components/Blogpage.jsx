import React, { useState } from "react";

const BlogTable = () => {
  const [search, setSearch] = useState("");
  const [blogs, setBlogs] = useState([
    { id: 1, name: "XY course", writer: "Kristin Watson", date: "7/11/19", description: "Blog about XY course" },
    { id: 2, name: "XY course", writer: "Ralph Edwards", date: "8/15/17", description: "Intro to XY course" },
    { id: 3, name: "XY course", writer: "Cody Fisher", date: "8/21/15", description: "Detailed guide" },
    { id: 4, name: "XY course", writer: "Courtney Henry", date: "10/28/12", description: "Learning XY step by step" },
  ]);

  const [newBlog, setNewBlog] = useState({ name: "", writer: "", date: "", description: "" });
  const [editId, setEditId] = useState(null);

  const handleDelete = (id) => {
    setBlogs(blogs.filter((b) => b.id !== id));
  };

  const handleAddBlog = () => {
    if (!newBlog.name || !newBlog.writer || !newBlog.date) return alert("Fill all fields!");
    setBlogs([...blogs, { id: blogs.length + 1, ...newBlog }]);
    setNewBlog({ name: "", writer: "", date: "", description: "" });
  };

  const handleEdit = (id) => {
    const blog = blogs.find((b) => b.id === id);
    setNewBlog(blog);
    setEditId(id);
  };

  const handleSaveEdit = () => {
    setBlogs(blogs.map((b) => (b.id === editId ? newBlog : b)));
    setNewBlog({ name: "", writer: "", date: "", description: "" });
    setEditId(null);
  };

  const filteredBlogs = blogs.filter(
    (b) =>
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.writer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      {/* Search and Add Blog */}
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="p-2 border rounded-lg w-1/3 shadow"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
          onClick={() => setEditId(null)}
        >
          Add Blog
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-lg p-4">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="p-2">#</th>
              <th className="p-2">Blog name</th>
              <th className="p-2">Writer name</th>
              <th className="p-2">Date of Publish</th>
              <th className="p-2">Description</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBlogs.map((b, index) => (
              <tr key={b.id} className="border-b hover:bg-gray-100 transition">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{b.name}</td>
                <td className="p-2">{b.writer}</td>
                <td className="p-2">{b.date}</td>
                <td className="p-2">{b.description}</td>
                <td className="p-2 flex gap-2 justify-center">
                  <button
                    onClick={() => handleEdit(b.id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(b.id)}
                    className="bg-gray-300 text-black px-3 py-1 rounded hover:bg-gray-400"
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Form */}
      <div className="mt-6 bg-white p-4 rounded-xl shadow-lg">
        <h2 className="text-lg font-bold mb-3">{editId ? "Edit Blog" : "Add New Blog"}</h2>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Blog Name"
            value={newBlog.name}
            onChange={(e) => setNewBlog({ ...newBlog, name: e.target.value })}
            className="p-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Writer Name"
            value={newBlog.writer}
            onChange={(e) => setNewBlog({ ...newBlog, writer: e.target.value })}
            className="p-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Date of Publish"
            value={newBlog.date}
            onChange={(e) => setNewBlog({ ...newBlog, date: e.target.value })}
            className="p-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Description"
            value={newBlog.description}
            onChange={(e) => setNewBlog({ ...newBlog, description: e.target.value })}
            className="p-2 border rounded-lg"
          />
        </div>
        <div className="mt-4">
          {editId ? (
            <button
              onClick={handleSaveEdit}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
            >
              Save Changes
            </button>
          ) : (
            <button
              onClick={handleAddBlog}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Add Blog
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogTable;
