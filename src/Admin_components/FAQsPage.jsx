import React, { useState } from "react";
import { motion } from "framer-motion";

const FAQComponent = () => {
  const [faqs, setFaqs] = useState([
    {
      id: 1,
      question: "How do I search for properties on Homyfyd?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: 2,
      question: "What documents do I need to sell my property through Homyfyd?",
      answer:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      id: 3,
      question: "How can I contact a Homyfyd agent?",
      answer:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [newFaq, setNewFaq] = useState({ question: "", answer: "" });

  const handleAddFaq = () => {
    if (newFaq.question && newFaq.answer) {
      setFaqs([...faqs, { id: Date.now(), ...newFaq }]);
      setNewFaq({ question: "", answer: "" });
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    setFaqs(faqs.filter((faq) => faq.id !== id));
  };

  const handleEdit = (faq) => {
    setEditingFaq(faq);
    setNewFaq({ question: faq.question, answer: faq.answer });
    setShowForm(true);
  };

  const handleUpdateFaq = () => {
    setFaqs(
      faqs.map((faq) =>
        faq.id === editingFaq.id ? { ...faq, ...newFaq } : faq
      )
    );
    setEditingFaq(null);
    setNewFaq({ question: "", answer: "" });
    setShowForm(false);
  };

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-700">FAQs</h2>
        <button
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow"
          onClick={() => {
            setEditingFaq(null);
            setNewFaq({ question: "", answer: "" });
            setShowForm(true);
          }}
        >
          Add FAQ
        </button>
      </div>

      <input
        type="text"
        placeholder="Search FAQs..."
        className="w-full p-3 mb-6 border rounded-lg shadow-sm"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FAQ Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFaqs.map((faq) => (
          <motion.div
            key={faq.id}
            className="border rounded-2xl p-6 shadow hover:shadow-lg transition"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
            <p className="text-gray-600 mb-4">{faq.answer}</p>
            <div className="flex gap-3">
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg"
                onClick={() => handleEdit(faq)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg"
                onClick={() => handleDelete(faq.id)}
              >
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add/Edit FAQ Form Modal */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-300 bg-opacity-40">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              {editingFaq ? "Edit FAQ" : "Add New FAQ"}
            </h2>
            <input
              type="text"
              placeholder="Question"
              className="w-full p-2 mb-3 border rounded"
              value={newFaq.question}
              onChange={(e) =>
                setNewFaq({ ...newFaq, question: e.target.value })
              }
            />
            <textarea
              placeholder="Answer"
              className="w-full p-2 mb-3 border rounded"
              rows="4"
              value={newFaq.answer}
              onChange={(e) =>
                setNewFaq({ ...newFaq, answer: e.target.value })
              }
            />
            <div className="flex justify-end gap-3">
              <button
                className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-1 rounded"
                onClick={() => {
                  setShowForm(false);
                  setEditingFaq(null);
                  setNewFaq({ question: "", answer: "" });
                }}
              >
                Cancel
              </button>
              {editingFaq ? (
                <button
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded"
                  onClick={handleUpdateFaq}
                >
                  Update
                </button>
              ) : (
                <button
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded"
                  onClick={handleAddFaq}
                >
                  Add
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FAQComponent;
