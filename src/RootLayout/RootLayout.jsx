import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar/Navbar";
import Hero from "../Components/Hero/Hero";
import Footer from "../Components/Footer/Footer";
import NewsSection from "../Components/NewsSection/NewsSection";
import ExpenseSummary from "../Components/ExpenseSummary/ExpenseSummary";
import CustomerSupport from "../Components/CustomerSupport/CustomerSupport";
import SecurityTips from "../Components/SecurityTips/SecurityTips";

const RootLayout = () => {
  return (
    <div className="bg-blue-50 min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1">
        <Outlet>
          <Hero />
        </Outlet>

        {/* Info Cards Section */}
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <NewsSection />
            <ExpenseSummary
              expenses={{
                electricity: 3200,
                gas: 1200,
                internet: 1000,
              }}
            />
            <CustomerSupport />
            <SecurityTips />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RootLayout;
