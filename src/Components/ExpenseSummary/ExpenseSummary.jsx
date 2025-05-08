import React from "react";

const ExpenseSummary = () => {
  return (
    <section class="bg-white py-10 px-10 rounded-2xl shadow-md">
      <h2 class="text-xl font-bold text-gray-800 mb-4">এই মাসের খরচ</h2>
      <div class="grid grid-cols-2 gap-4 text-gray-700">
        <div class="bg-gray-100 p-4 rounded-xl">💡 বিদ্যুৎ: ৳৩২০০</div>
        <div class="bg-gray-100 p-4 rounded-xl">🔥 গ্যাস: ৳১২০০</div>
        <div class="bg-gray-100 p-4 rounded-xl">🌐 ইন্টারনেট: ৳১০০০</div>
        <div class="bg-blue-100 p-4 rounded-xl font-semibold">মোট: ৳৮৭৫০</div>
      </div>
      <p class="text-sm text-gray-500 mt-3">
        গত মাসের তুলনায় <span class="text-red-600 font-bold">১২% বেশি</span>
      </p>
    </section>
  );
};

export default ExpenseSummary;
