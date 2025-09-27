// import React from "react";
// import "./App.css";

// export default function Footer() {
//   return (
//     <footer className="footer">
//       <div className="container">
//         <p>&copy; {new Date().getFullYear()} MediCare. All rights reserved.</p>
//       </div>
//     </footer>
//   );
// }
import React from "react";

const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 text-center p-6 mt-10">
    <p className="text-sm">
      © 2025 <span className="font-bold text-white">MediStore</span>. All Rights Reserved.
    </p>
  </footer>
);

export default Footer;
