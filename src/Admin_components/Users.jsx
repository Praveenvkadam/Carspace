import React, { useState } from "react";

const Users = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [search, setSearch] = useState("");
  const [data, setData] = useState([
    { id: 1, carName: "Audi A4", date: "2015-05-27", full: 130, paid: 130, balance: 0, status: "Delivered" },
    { id: 2, carName: "BMW X5", date: "2019-07-11", full: 536, paid: 0, balance: 536, status: "Pending" },
    { id: 3, carName: "Tesla Model 3", date: "2017-08-15", full: 600, paid: 0, balance: 600, status: "Pending" },
    { id: 4, carName: "Toyota Camry", date: "2015-08-21", full: 738, paid: 0, balance: 738, status: "Pending" },
    { id: 5, carName: "Honda Civic", date: "2012-10-28", full: 177, paid: 0, balance: 177, status: "Pending" },
    { id: 6, carName: "Ford Mustang", date: "2013-10-06", full: 798, paid: 0, balance: 798, status: "Pending" },
    { id: 7, carName: "Hyundai Verna", date: "2012-04-21", full: 703, paid: 0, balance: 703, status: "Pending" },
  ]);

  // Filter Data
  const filteredData = data.filter((item) => {
    const itemDate = new Date(item.date);
    const sDate = startDate ? new Date(startDate) : null;
    const eDate = endDate ? new Date(endDate) : null;
    const isInRange =
      (!sDate || itemDate >= sDate) && (!eDate || itemDate <= eDate);
    const isSearchMatch = item.carName
      .toLowerCase()
      .includes(search.toLowerCase());
    return isInRange && isSearchMatch;
  });

  // Button Handlers
  const handleSendUpdate = () => {
    alert("Update sent ✅");
  };

  const handleDownload = (format) => {
    alert(`Downloading as ${format}...`);
  };

  const handleAddVehicle = () => {
    const newVehicle = {
      id: data.length + 1,
      carName: "New Car",
      date: new Date().toISOString().split("T")[0],
      full: 500,
      paid: 200,
      balance: 300,
      status: "Pending",
    };
    setData([...data, newVehicle]);
  };

  const handleStatusChange = (id, newStatus) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  // Status Badge Styling
  const statusClasses = {
    Delivered: "bg-green-100 text-green-600 border border-green-400",
    Pending: "bg-yellow-100 text-yellow-700 border border-yellow-400",
    Cancelled: "bg-red-100 text-red-600 border border-red-400",
  };

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-lg">
        <div>
          <h2 className="text-3xl font-bold text-blue-700">Wade Warren</h2>
          <p className="text-gray-500">Bangalore</p>
          <p className="flex items-center gap-2 text-gray-600 mt-2">
            📞 (406) 555-0120
          </p>
          <p className="flex items-center gap-2 text-gray-600">
            ✉️ felicia.reid@example.com
          </p>
        </div>
        <div className="text-right">
          <h3 className="text-lg font-semibold">
            Balance: <span className="text-red-500 text-xl">$3200</span>
          </h3>
          <button
            onClick={handleSendUpdate}
            className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-2 mt-3 rounded-lg shadow hover:opacity-90 transition"
          >
            Send Update
          </button>
        </div>
      </div>

      {/* Purchase Details */}
      <h2 className="text-2xl font-bold text-blue-700 mt-8 mb-4">
        Purchase Details
      </h2>

      {/* Filters */}
      <div className="flex justify-between items-center flex-wrap gap-4 bg-white p-4 rounded-lg shadow">
        <div className="flex gap-2">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border p-2 rounded-lg shadow-sm"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border p-2 rounded-lg shadow-sm"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleDownload("PDF")}
            className="bg-white border px-5 py-2 rounded-lg shadow hover:bg-gray-100"
          >
            📄 Download as
          </button>
          <button
            onClick={handleAddVehicle}
            className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-5 py-2 rounded-lg shadow hover:opacity-90 transition"
          >
            ➕ Add Vehicle
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mt-6">
        <input
          type="text"
          placeholder="🔍 Search car name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded-lg w-full shadow-md"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-6 bg-white rounded-2xl shadow-lg">
        <table className="w-full text-sm rounded-lg overflow-hidden">
          <thead className="bg-blue-100 text-blue-700 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Car Name</th>
              <th className="p-3">Date</th>
              <th className="p-3">Full amount</th>
              <th className="p-3">Paid amount</th>
              <th className="p-3">Balance</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, i) => (
              <tr
                key={item.id}
                className={`text-center ${
                  i % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-blue-50 transition`}
              >
                <td className="p-3 font-medium text-gray-600">
                  {String(item.id).padStart(2, "0")}
                </td>
                <td className="p-3 font-medium">{item.carName}</td>
                <td className="p-3">{item.date}</td>
                <td className="p-3">${item.full}</td>
                <td className="p-3">${item.paid}</td>
                <td className="p-3">${item.balance}</td>
                <td className="p-3">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      handleStatusChange(item.id, e.target.value)
                    }
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClasses[item.status]}`}
                  >
                    <option>Delivered</option>
                    <option>Pending</option>
                    <option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="text-center p-6 text-gray-500 italic"
                >
                  🚫 No results found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
