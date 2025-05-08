import React from "react";

const SecurityTips = () => {
  return (
    <section class="bg-yellow-50 py-10 px-10 rounded-2xl border border-yellow-300">
      <h2 class="text-xl font-bold text-gray-800 mb-4">🔒 নিরাপত্তা টিপস</h2>
      <ul class="list-disc pl-5 space-y-2 text-gray-700">
        <li>OTP বা পাসওয়ার্ড কারো সাথে শেয়ার করবেন না।</li>
        <li>সন্দেহজনক লিংকে ক্লিক করবেন না।</li>
        <li>নিয়মিত পাসওয়ার্ড পরিবর্তন করুন।</li>
        <li>পাবলিক কম্পিউটারে লগইন করার পর লগআউট করতে ভুলবেন না।</li>
      </ul>
    </section>
  );
};

export default SecurityTips;
