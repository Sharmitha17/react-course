// import { useContext } from "react";
// import { UserContext } from "./App";
// import "./Header.css";
// import { Routes, Route, Link, useNavigate } from "react-router-dom";
// import Store from "./store";
// import Ipad from "./Ipad";
// import Iphone from "./Iphone";
// import User from "./user";

// const Headerpart = () => {

//   const user = useContext(UserContext);  
// const navigate=useNavigate();
//   return (
//     <>
//       <div className="Header">
//         <nav className="menuHeader">
//           <ul className="ulHeader">
//             <li>
//               <img
//                 src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png"
//                 alt="apple logo"
//                 width="60"
//                 height="40"
//               />
//             </li>

//             {/* ✅ Use 'user' instead of 'bat' */}
//             <li>
//               <Link to="/store">{user.col1}</Link>
//             </li>
//             <li>
//   <Link to="/ipad">{user.col2}</Link>  
// </li>

            
//             <li>
//               <Link to ="./Iphone">{user.col3}</Link>
//               </li>
              

//             <li>Watch</li>
//             <li>Vision</li>
//             <li>AirPods</li>
//             <li>TV & Home</li>
//             <li>Entertainment</li>
//             <li>Accessories</li>
//             <li>Support</li>
//           </ul>
//         </nav>
//       </div>

//       <Routes>
//         <Route path="/store" element={<Store />} />
//         <Route path="/ipad" element={<Ipad />} />
//         <Route path="/iphone" element={<Iphone />} />
//         <Route path="/user/:id" element={<User/>}/>
//       </Routes>
//     <button
//         onClick={() => navigate("/ipad")}
//         style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}
//       >
//         Go to iPad Page
//       </button>
//     </>
//   );
// };

// export default Headerpart;






// import './Header.css';
// import React from "react";
// import { Routes, Route, useNavigate, Link } from "react-router-dom";
// import Store from "./store";
// import User from './user';
// import Ipad from "./Ipad"
// import Iphone from"./Iphone"
// import BuyNow from './BuyNow';
// import {suspense,lazy} from React;

// const Home =lazy(()=> import("./loadlazy/Home"));
// const About =lazy(()=> import("./loadlazy/about"));
// const contact =lazy(()=> import("./loadlazy/contact"));


// const Headerpart = () => {
//     const navigate = useNavigate();

//     return (
//         <>
//             <nav className="Header">
//                 <ul className="ulHeader">
//                   <Link to ></Link>
//                     <li>
//                         <img src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png" width={30} height={20} />
//                     </li>
//                     <li><Link to="/store">Store</Link></li>
//                    <Link to="Ipad"> <li>iPad</li></Link>

//                    <Link to="Iphone"> <li>Iphone</li></Link>
//                     <li>iPhone</li>
//                     <li>Watch</li>
//                     <li>Vision</li>
//                     <li>AirPods</li>
//                     <li>TV & Home</li>
//                     <li>Entertainment</li>
//                     <li>Accessories</li>
//                     <li>Support</li>
//                 </ul>
//             </nav>

//             <Routes>
//                 <Route path="/store/*" element={<Store />} />
//                 <Route path="/user/:id" element={<User />} />
//                 <Route path="/Ipad" element={<Ipad/>} />
//             </Routes>

//             <button onClick={() => navigate("/store")}>Navigate</button>
//             <Store/>
//         </>
//     );
// };

// export default Headerpart;
// import './Header.css'
// import { useContext } from "react";
// import { UserContext } from './App';
// import { Link, useNavigate } from "react-router-dom";

// export const Header = () => {
//     const bat = useContext(UserContext);
//     const navigate = useNavigate();

//     return (
//         <>
//             <div className="Header">
//                 <nav className="menuHeader">
//                     <ul className="ulHeader">
//                         <Link to="/">
//                             <li>
//                                 <img
//                                     src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png"
//                                     alt="apple logo" width="30" height="20"
//                                 />
//                             </li>
//                         </Link>
//                         <Link to="/store"><li>{bat.col1}</li></Link>
//                         <Link to="/ipad"><li>{bat.col2}</li></Link>
//                         <li>iPhone</li>
//                         <li>Watch</li>
//                         <li>Vision</li>
//                         <li>Airpods</li>
//                         <li>TV & Home</li>
//                         <li>Entertainment</li>
//                         <li>Accessories</li>
//                         <li>Support</li>
//                     </ul>
//                 </nav>
//             </div>

//             {/* Example navigate button */}
//             <button onClick={() => navigate("/about")}>Go to About</button>
//         </>
//     );
// };
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = ({ cartCount }) => {
  const [search, setSearch] = useState("");
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white px-8 py-4 flex flex-col md:flex-row justify-between items-center shadow-lg sticky top-0 z-50">
      <Link to="/" className="text-3xl font-extrabold tracking-wide mb-2 md:mb-0">
        💊 MediStore
      </Link>

      {location.pathname === "/medicines" && (
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search medicines..."
          className="px-4 py-2 rounded-lg text-gray-800 w-full md:w-80 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 mb-3 md:mb-0"
        />
      )}

      <nav>
        <ul className="flex space-x-6 text-lg font-medium">
          <li>
            <Link
              to="/"
              className="hover:text-yellow-300 transition"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/medicines"
              className="hover:text-yellow-300 transition"
            >
              Medicines
            </Link>
          </li>
          <li className="relative cursor-pointer hover:text-yellow-300 transition">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-3 -right-5 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
