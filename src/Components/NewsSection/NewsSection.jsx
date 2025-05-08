import React from "react";

const NewsSection = () => {
  return (
    <section class="bg-gray-300 py-10 px-10 rounded-2xl">
      <h2 class="text-xl font-bold text-gray-800 mb-4">সাম্প্রতিক খবর</h2>
      <ul class="space-y-3">
        <li class="bg-white p-4 rounded-xl shadow-sm">
          🔔 <strong>১০ মে:</strong> সিস্টেম রক্ষণাবেক্ষণ হবে রাত ১২টা থেকে ২টা।
        </li>
        <li class="bg-white p-4 rounded-xl shadow-sm">
          ⚡ <strong>০১ এপ্রিল:</strong> নতুন বিদ্যুৎ বিল বিভাগ যুক্ত হয়েছে।
        </li>
        <li class="bg-white p-4 rounded-xl shadow-sm">
          🆕 মোবাইল অ্যাপে নতুন ফিচার যুক্ত হয়েছে।
        </li>
      </ul>
    </section>
  );
};

export default NewsSection;
