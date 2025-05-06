import React from "react";

const Footer = () => {
  return (
    <footer className="footer items-end bg-[#E2E8F0] text-[#1E3A8A] sm:footer-horizontal footer-center p-4">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by DeshBill
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
