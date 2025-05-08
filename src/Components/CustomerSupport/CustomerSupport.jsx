import React, { useState } from "react";

const CustomerSupport = () => {
  const [showForm, setShowForm] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const toggleForm = () => setShowForm(!showForm);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowForm(false);
    setShowToast(true);

    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <section className="bg-white py-10 px-10 rounded-2xl shadow-md relative">
      <h2 className="text-xl font-bold text-gray-800 mb-4">গ্রাহক সহায়তা</h2>
      <p className="text-gray-600 mb-4">
        কোনো সমস্যায় পড়লে আমাদের হেল্পলাইনে কল করুন বা বার্তা পাঠান।
      </p>
      <div className="space-y-3">
        <p>
          <strong>📞 হেল্পলাইন:</strong> ১৬২৩৪
        </p>
        <p>
          <strong>✉️ ইমেইল:</strong> deshbill@gmail.com
        </p>
        <button
          onClick={toggleForm}
          className="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          যোগাযোগ ফর্ম
        </button>
      </div>

      {showForm && (
        <div className="absolute top-0 left-0 w-full h-full bg-gray-300 p-1 bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
            <h3 className="text-lg font-semibold mb-4">যোগাযোগ করুন</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="আপনার নাম"
                className="w-full px-4 py-2 border rounded-md"
                required
              />
              <input
                type="email"
                placeholder="আপনার ইমেইল"
                className="w-full px-4 py-2 border rounded-md"
                required
              />
              <textarea
                rows="4"
                placeholder="আপনার বার্তা"
                className="w-full px-4 py-2 border rounded-md"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                পাঠান
              </button>
            </form>
            <button
              onClick={toggleForm}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Toast Message */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-3 rounded-xl shadow-lg animate-fade-in">
          ✅ আপনার অনুরোধটি সফলভাবে পাঠানো হয়েছে!
        </div>
      )}
    </section>
  );
};

export default CustomerSupport;
