import React from "react";

const ExpenseSummary = ({ expenses = {} }) => {
  const total = Object.values(expenses).reduce((sum, value) => sum + value, 0);
  const lastMonthTotal = 7800; // ধরো গত মাসের মোট খরচ
  const percentChange = ((total - lastMonthTotal) / lastMonthTotal) * 100;
  const isIncrease = percentChange > 0;

  return (
    <section className="bg-white py-10 px-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold text-gray-800 mb-4">এই মাসের খরচ</h2>
      <div className="grid grid-cols-2 gap-4 text-gray-700">
        <div className="bg-gray-100 p-4 rounded-xl">💡 বিদ্যুৎ: ৳{expenses.electricity}</div>
        <div className="bg-gray-100 p-4 rounded-xl">🔥 গ্যাস: ৳{expenses.gas}</div>
        <div className="bg-gray-100 p-4 rounded-xl">🌐 ইন্টারনেট: ৳{expenses.internet}</div>
        <div className="bg-blue-100 p-4 rounded-xl font-semibold">মোট: ৳{total}</div>
      </div>
      <p className="text-sm text-gray-500 mt-3">
        গত মাসের তুলনায়{" "}
        <span className={isIncrease ? "text-red-600 pt-3 font-bold" : "text-green-600 font-bold"}>
          {Math.abs(percentChange.toFixed(1))}% {isIncrease ? "বেশি" : "কম"}
        </span>
      </p>
    </section>
  );
};

export default ExpenseSummary;
