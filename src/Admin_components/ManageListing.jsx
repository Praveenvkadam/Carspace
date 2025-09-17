import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ManageListing = () => {
  const [listings, setListings] = useState([
    { id: 1, title: "Car A", price: "₹10,00,000" },
    { id: 2, title: "Car B", price: "₹8,50,000" },
    { id: 3, title: "Car C", price: "₹12,00,000" },
  ]);

  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ id: null, title: "", price: "" });

  const handleOpen = (car = null) => {
    if (car) {
      setFormData(car);
    } else {
      setFormData({ id: null, title: "", price: "" });
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    if (formData.id) {
      // update existing
      setListings((prev) =>
        prev.map((c) => (c.id === formData.id ? formData : c))
      );
    } else {
      // add new
      setListings((prev) => [
        ...prev,
        { ...formData, id: prev.length + 1 },
      ]);
    }
    setOpen(false);
  };

  const handleDelete = (id) => {
    setListings((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Listings</h1>
        <button
          onClick={() => handleOpen()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Add Car
        </button>
      </div>

      {/* Listing cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {listings.map((car) => (
          <div
            key={car.id}
            className="p-4 border rounded-lg shadow-sm bg-white flex flex-col justify-between"
          >
            <div>
              <h2 className="text-lg font-semibold">{car.title}</h2>
              <p className="text-gray-600">{car.price}</p>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleOpen(car)}
                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(car.id)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-lg p-6 w-96 shadow-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h2 className="text-xl font-bold mb-4">
                {formData.id ? "Edit Car" : "Add Car"}
              </h2>
              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  name="title"
                  placeholder="Car Title"
                  value={formData.title}
                  onChange={handleChange}
                  className="border p-2 rounded"
                />
                <input
                  type="text"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                  className="border p-2 rounded"
                />
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageListing;
