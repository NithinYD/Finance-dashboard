import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie } from "recharts";
import { useState } from "react";
import { transactionsData } from "./data/mockData";

function App() {
const [transactions, setTransactions] = useState(transactionsData); // ✅ make it stateful
const [search, setSearch] = useState(""); // for search input
const [role, setRole] = useState("viewer"); // for role-based simulation   // ✅ ADD THIS

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6">Finance Dashboard</h1>
      
      {/* Role Switch */}
      <select
        className="mb-6 p-2 border rounded"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">Balance</p>
          <h2 className="text-xl font-bold">₹{balance}</h2>
        </div>

        <div className="bg-green-100 p-4 rounded shadow">
          <p className="text-gray-500">Income</p>
          <h2 className="text-xl font-bold">₹{income}</h2>
        </div>

        <div className="bg-red-100 p-4 rounded shadow">
          <p className="text-gray-500">Expenses</p>
          <h2 className="text-xl font-bold">₹{expenses}</h2>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Balance Trend</h2>
          <LineChart width={400} height={300} data={transactions}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="#3b82f6" />
          </LineChart>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Spending Breakdown</h2>
          <PieChart width={400} height={300}>
            <Pie
              data={transactions.filter(t => t.type === "expense")}
              dataKey="amount"
              nameKey="category"
              outerRadius={100}
            />
            <Tooltip />
          </PieChart>
        </div>

      </div>

       {/* Transactions Section */}
      <h2 className="text-xl font-semibold mb-2">Transactions</h2>

      <input
        type="text"
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-3 p-2 border rounded w-full"
      />

      {/* Add Transaction Button - Only for Admin */}
      {role === "admin" && (
        <button
          className="mb-3 p-2 bg-blue-500 text-white rounded"
          onClick={() => {
            const date = prompt("Enter date (YYYY-MM-DD):");
            const amount = parseFloat(prompt("Enter amount:"));
            const category = prompt("Enter category:");
            const type = prompt("Enter type (income/expense):");

            if (date && !isNaN(amount) && category && (type === "income" || type === "expense")) {
              const newTransaction = {
                id: transactions.length + 1,
                date,
                amount,
                category,
                type
              };
              setTransactions([...transactions, newTransaction]);
            } else {
              alert("Invalid input!");
            }
          }}
        >
          Add Transaction
        </button>
      )}

      {/* Transaction Table */}
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Date</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Category</th>
            <th className="p-2">Type</th>
          </tr>
        </thead>
        <tbody>
          {transactions
            .filter(t => t.category.toLowerCase().includes(search.toLowerCase()))
            .map(t => (
              <tr key={t.id} className="text-center border-t">
                <td className="p-2">{t.date}</td>
                <td className="p-2">₹{t.amount}</td>
                <td className="p-2">{t.category}</td>
                <td className="p-2">{t.type}</td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* Insights Section */}
      <h2 className="text-xl font-semibold mt-6">Insights</h2>

      <p className="mt-2">
        💡 Highest Spending: {
          transactions
            .filter(t => t.type === "expense")
            .sort((a, b) => b.amount - a.amount)[0]?.category || "None"
        }
      </p>

      <p>💰 Total Expenses: ₹{expenses}</p>
      <p>📊 Net Balance: ₹{balance}</p>
    </div>
  );
}

export default App;