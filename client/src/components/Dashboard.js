import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchExpenses = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/expense/${user._id}`
    );
    setExpenses(res.data);
  };

  const filteredExpenses = expenses.filter((exp) => {
    if (!startDate && !endDate) return true;
    const expenseDate = new Date(exp.date);
    if (startDate && expenseDate < new Date(startDate)) return false;
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      if (expenseDate > end) return false;
    }
    return true;
  });

  const total = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  const filteredTotal = filteredExpenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0
  );

  useEffect(() => {
    if (!user?._id) {
      navigate("/");
      return;
    }
    fetchExpenses();
  }, [navigate, user?._id]);

  const addExpense = async () => {
    if (!user?._id) {
      alert("Please login first.");
      navigate("/");
      return;
    }

    if (!title || !amount || !category) {
      alert("Please fill in all fields");
      return;
    }

    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      alert("Please enter a valid amount greater than 0");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/expense/add", {
        userId: user._id,
        title,
        amount: parsedAmount,
        category,
      });

      setTitle("");
      setAmount("");
      setCategory("");

      fetchExpenses();
    } catch (err) {
      const message =
        err.response?.data?.msg ||
        err.response?.data?.error ||
        "Failed to add expense";
      alert(message);
    }
  };

  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/api/expense/${id}`);
    fetchExpenses();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-slate-100">
      <header className="border-b border-white/10 bg-slate-900/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold">Expense Tracker</h1>
            <p className="text-sm text-slate-300">Welcome, {user?.name || "User"}</p>
          </div>
          <div className="flex items-center gap-3">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/charts"
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`
              }
            >
              Charts
            </NavLink>
            <button
              className="rounded-lg bg-red-500/90 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
              onClick={() => {
                localStorage.clear();
                window.location.href = "/";
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl p-6">
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-xl">
            <p className="text-sm text-slate-300">Total Expenses</p>
            <p className="mt-1 text-3xl font-bold">₹{total.toFixed(2)}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-xl">
            <p className="text-sm text-slate-300">Date-wise Total</p>
            <p className="mt-1 text-3xl font-bold">₹{filteredTotal.toFixed(2)}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-xl">
            <p className="text-sm text-slate-300">Transactions</p>
            <p className="mt-1 text-3xl font-bold">{filteredExpenses.length}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-xl mb-6">
          <h2 className="text-lg font-semibold mb-4">Date-wise Calculation</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <input
              type="date"
              className="rounded-lg border border-white/20 bg-slate-950/50 p-2"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <input
              type="date"
              className="rounded-lg border border-white/20 bg-slate-950/50 p-2"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
            <button
              className="rounded-lg bg-white/10 px-4 py-2 text-sm hover:bg-white/20"
              onClick={() => {
                setStartDate("");
                setEndDate("");
              }}
            >
              Clear Filter
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-xl mb-6">
          <h2 className="text-lg font-semibold mb-4">Add Expense</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <input
              className="rounded-lg border border-white/20 bg-slate-950/50 p-2"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className="rounded-lg border border-white/20 bg-slate-950/50 p-2"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <input
              className="rounded-lg border border-white/20 bg-slate-950/50 p-2"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <button
              className="rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              onClick={addExpense}
            >
              Add
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-xl">
          <h2 className="text-lg font-semibold mb-4">All Expenses</h2>

          {filteredExpenses.length === 0 ? (
            <p className="text-slate-300">No expenses added for selected date range</p>
          ) : (
            filteredExpenses.map((exp) => (
              <div
                key={exp._id}
                className="flex justify-between border-b border-white/10 py-3"
              >
                <div>
                  <p className="font-medium">{exp.title}</p>
                  <p className="text-sm text-slate-300">
                    ₹{Number(exp.amount).toFixed(2)} • {exp.category} •{" "}
                    {new Date(exp.date).toLocaleDateString()}
                  </p>
                </div>

                <button
                  className="text-red-300 hover:text-red-200"
                  onClick={() => deleteExpense(exp._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;