import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";

function Charts() {
  const [expenses, setExpenses] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [activeTab, setActiveTab] = useState("analytics");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchExpenses = async () => {
      if (!user?._id) {
        navigate("/");
        return;
      }

      const res = await axios.get(`http://localhost:5000/api/expense/${user._id}`);
      setExpenses(res.data);
    };

    fetchExpenses();
  }, [navigate, user?._id]);

  const filteredExpenses = useMemo(() => {
    return expenses.filter((exp) => {
      const expenseDate = new Date(exp.date);
      if (startDate && expenseDate < new Date(startDate)) return false;
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        if (expenseDate > end) return false;
      }
      return true;
    });
  }, [expenses, startDate, endDate]);

  const categoryData = useMemo(() => {
    const grouped = filteredExpenses.reduce((acc, exp) => {
      const key = exp.category || "Other";
      acc[key] = (acc[key] || 0) + Number(exp.amount);
      return acc;
    }, {});

    return Object.entries(grouped).sort((a, b) => b[1] - a[1]);
  }, [filteredExpenses]);

  const dailyTotals = useMemo(() => {
    const grouped = filteredExpenses.reduce((acc, exp) => {
      const key = new Date(exp.date).toLocaleDateString();
      acc[key] = (acc[key] || 0) + Number(exp.amount);
      return acc;
    }, {});

    return Object.entries(grouped).sort(
      (a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime()
    );
  }, [filteredExpenses]);

  const maxCategoryValue = categoryData.length ? categoryData[0][1] : 1;
  const rangeTotal = filteredExpenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0
  );
  const transactionCount = filteredExpenses.length;
  const averageSpend = transactionCount ? rangeTotal / transactionCount : 0;
  const currentDate = new Date();
  const currentMonthExpenses = expenses.filter((exp) => {
    const expDate = new Date(exp.date);
    return (
      expDate.getMonth() === currentDate.getMonth() &&
      expDate.getFullYear() === currentDate.getFullYear()
    );
  });
  const currentMonthTotal = currentMonthExpenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0
  );
  const currentMonthAverage = currentMonthExpenses.length
    ? currentMonthTotal / currentMonthExpenses.length
    : 0;
  const currentMonthName = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-slate-100">
      <header className="border-b border-white/10 bg-slate-900/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold">Expense Analytics</h1>
            <p className="text-sm text-slate-300">
              Date-wise calculations and category split
            </p>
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

      <main className="mx-auto max-w-6xl p-6">
        <section className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-xl mb-6">
          <div className="flex items-center gap-3">
            <button
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === "analytics"
                  ? "bg-blue-600 text-white"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
              onClick={() => setActiveTab("analytics")}
            >
              Analytics
            </button>
            <button
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === "filter"
                  ? "bg-blue-600 text-white"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
              onClick={() => setActiveTab("filter")}
            >
              Filter
            </button>
            <button
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === "average"
                  ? "bg-blue-600 text-white"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
              onClick={() => setActiveTab("average")}
            >
              Average
            </button>
          </div>
        </section>

        {activeTab === "analytics" ? (
          <section>
            <div className="grid gap-4 md:grid-cols-3 mb-6">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-xl">
                <p className="text-xs text-slate-300">Total Spend</p>
                <p className="text-2xl font-bold mt-1">₹{rangeTotal.toFixed(2)}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-xl">
                <p className="text-xs text-slate-300">Transactions</p>
                <p className="text-2xl font-bold mt-1">{transactionCount}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-xl">
                <p className="text-xs text-slate-300">Average Spend</p>
                <p className="text-2xl font-bold mt-1">₹{averageSpend.toFixed(2)}</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-xl">
                <h3 className="mb-4 text-lg font-semibold">Category Breakdown</h3>
                {categoryData.length === 0 ? (
                  <p className="text-slate-300">No data for selected date range</p>
                ) : (
                  categoryData.map(([category, value]) => (
                    <div key={category} className="mb-4">
                      <div className="mb-1 flex justify-between text-sm">
                        <span>{category}</span>
                        <span>₹{value.toFixed(2)}</span>
                      </div>
                      <div className="h-3 rounded-full bg-white/10">
                        <div
                          className="h-3 rounded-full bg-blue-500"
                          style={{
                            width: `${Math.max((value / maxCategoryValue) * 100, 8)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-xl">
                <h3 className="mb-4 text-lg font-semibold">Daily Totals</h3>
                {dailyTotals.length === 0 ? (
                  <p className="text-slate-300">No data for selected date range</p>
                ) : (
                  dailyTotals.map(([date, value]) => (
                    <div
                      key={date}
                      className="flex items-center justify-between border-b border-white/10 py-2 text-sm"
                    >
                      <span>{date}</span>
                      <span className="font-medium">₹{value.toFixed(2)}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        ) : activeTab === "filter" ? (
          <section className="grid gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 shadow-xl">
              <h2 className="text-lg font-semibold mb-4">Filter</h2>
              <div className="grid gap-4 md:grid-cols-4">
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
                <div className="rounded-lg border border-white/20 bg-slate-950/50 px-3 py-2">
                  <p className="text-xs text-slate-300">Range Total</p>
                  <p className="text-lg font-semibold">₹{rangeTotal.toFixed(2)}</p>
                </div>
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

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-xl">
              <h3 className="mb-4 text-lg font-semibold">Filtered Daily Calculation</h3>
              {dailyTotals.length === 0 ? (
                <p className="text-slate-300">No data for selected date range</p>
              ) : (
                dailyTotals.map(([date, value]) => (
                  <div
                    key={date}
                    className="flex items-center justify-between border-b border-white/10 py-2 text-sm"
                  >
                    <span>{date}</span>
                    <span className="font-medium">₹{value.toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>
          </section>
        ) : (
          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-xl">
              <h2 className="text-lg font-semibold mb-2">Monthly Reset Average</h2>
              <p className="text-sm text-slate-300 mb-4">
                This average includes only expenses from {currentMonthName}. It resets automatically every new month.
              </p>
              <div className="space-y-3">
                <div className="rounded-lg border border-white/20 bg-slate-950/50 px-4 py-3">
                  <p className="text-xs text-slate-300">Current Month Total</p>
                  <p className="text-2xl font-bold">₹{currentMonthTotal.toFixed(2)}</p>
                </div>
                <div className="rounded-lg border border-white/20 bg-slate-950/50 px-4 py-3">
                  <p className="text-xs text-slate-300">Current Month Transactions</p>
                  <p className="text-2xl font-bold">{currentMonthExpenses.length}</p>
                </div>
                <div className="rounded-lg border border-white/20 bg-slate-950/50 px-4 py-3">
                  <p className="text-xs text-slate-300">Monthly Average per Expense</p>
                  <p className="text-2xl font-bold">₹{currentMonthAverage.toFixed(2)}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-xl">
              <h3 className="mb-4 text-lg font-semibold">{currentMonthName} Entries</h3>
              {currentMonthExpenses.length === 0 ? (
                <p className="text-slate-300">No expenses found for this month</p>
              ) : (
                currentMonthExpenses.map((exp) => (
                  <div
                    key={exp._id}
                    className="flex items-center justify-between border-b border-white/10 py-2 text-sm"
                  >
                    <span>
                      {exp.title} • {exp.category}
                    </span>
                    <span className="font-medium">₹{Number(exp.amount).toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default Charts;
