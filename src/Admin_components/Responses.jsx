import React, { useState } from "react";
import { FiRefreshCw, FiSearch } from "react-icons/fi";

const Responses = () => {
  const [search, setSearch] = useState("");
  const [users] = useState([
    {
      id: "#01",
      name: "Amelia Tuner",
      email: "amelia@gmail.com",
      testDrive: "Yes",
      phone: "(406) 555-0120",
      description: "",
      car: "View",
    },
    {
      id: "#02",
      name: "John Smith",
      email: "john@gmail.com",
      testDrive: "No",
      phone: "(406) 555-0145",
      description: "Interested in SUV",
      car: "View",
    },
    {
      id: "#03",
      name: "Olivia Brown",
      email: "olivia@gmail.com",
      testDrive: "Yes",
      phone: "(406) 555-0199",
      description: "Looking for Sedan",
      car: "View",
    },
  ]);

  // Refresh
  const handleRefresh = () => {
    alert("Data refreshed ✅");
  };

  // Filter
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search)
  );

  return (
    <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 min-h-screen">
      <div className="bg-white rounded-xl shadow-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          {/* Search Bar */}
          <div className="relative w-1/3">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search responses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-full pl-10 pr-4 py-2 w-full focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Refresh Button */}
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 bg-red-500 text-white px-5 py-2 rounded-full shadow hover:bg-red-600 transition"
          >
            <FiRefreshCw className="animate-spin-slow" />
            Refresh
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-blue-100">
              <tr>
                <th className="border p-3 text-left">#ID</th>
                <th className="border p-3 text-left">Name</th>
                <th className="border p-3 text-left">Email</th>
                <th className="border p-3 text-left">Test Drive</th>
                <th className="border p-3 text-left">Phone Number</th>
                <th className="border p-3 text-left">Description</th>
                <th className="border p-3 text-left">Car Searched</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="border p-3">{user.id}</td>
                  <td className="border p-3 font-medium">{user.name}</td>
                  <td className="border p-3 text-gray-600">{user.email}</td>
                  <td className="border p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.testDrive === "Yes"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.testDrive}
                    </span>
                  </td>
                  <td className="border p-3">{user.phone}</td>
                  <td className="border p-3 italic text-gray-500">
                    {user.description || "—"}
                  </td>
                  <td className="border p-3">
                    <button className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm hover:bg-blue-600 transition">
                      {user.car}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center p-6 text-gray-500 italic"
                  >
                    No results found ❌
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Extra CSS for slow spin
const style = document.createElement("style");
style.innerHTML = `
  .animate-spin-slow {
    animation: spin 3s linear infinite;
  }
  @keyframes spin {
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

export default Responses;
