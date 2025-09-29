// import { createContext, useState } from "react";
// import ChildA from "./ChildA";
// import Headerpart from "./Header";   // ✅ must match Headerpart.js

// export const UserContext = createContext();

// function App() {
//   const [userName] = useState({
//     col1: "store",
//     col2: "ipad",
//     col3: "iPhone"
//   });

//   return (
//     <>
//       <UserContext.Provider value={userName}>
//        <Headerpart/>
        
//       </UserContext.Provider>
//     </>
//   );
// }

// export default App;

// import React, { createContext, useState, Suspense, lazy } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { Header } from "./Header";
// import Store from "./store";
// import Ipad from "./Ipad";

// const Home = lazy(() => import("./loadlazy/Home"));
// const About = lazy(() => import("./loadlazy/about"));
// const Contact = lazy(() => import("./loadlazy/contact"));
// export const UserContext = createContext();



// function App() {




//     const[userName,setUserName]=useState({
//         col1 :"store",
//         col2:"ipad",
//         theme:1,
//     });




//   return (<>
// <UserContext.Provider value={userName}>

//    {/*<ChildA/>*/}
//    {/* <ChildB/>*/}
//     {/*<button onClick={() => setUserName(prev => ({*/}
//     {/*    ...prev,*/}
//     {/*    theme: !prev.theme   */}
//     {/*}))}>*/}
//     {/*    Change*/}
//     {/*</button>*/}

//     {/*<button onClick={()=> setUserName(prev=>({*/}
//     {/*    ...userName,*/}
//     {/*    theme:!prev.theme*/}
//     {/*}))}>Change</button>*/}

//     <Header/>

//     <Suspense fallback={<h3>Loading Page...</h3>}>
//         <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/store" element={<Store />} />
//             <Route path="/ipad" element={<Ipad />} />
//         </Routes>
//     </Suspense>
// <Store/>

// </UserContext.Provider>



//       </>
//   );
// }

// export default App;import React, { useState } from "react";
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./Header";
// import Footer from "./Footer";
// import Home from "./Home";
// import Medicines from "./Medicines";
// import

// export default function App() {
//   const [cart, setCart] = useState([]);

//   return (
//     <Router>
//       <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100">
//         <Header cartCount={cart.length} />

//         <main className="flex-grow container mx-auto p-6">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route
//               path="/medicines"
// //               element={<Medicines cart={cart} setCart={setCart} />}
// //             />
// //           </Routes>
// //         </main>

// //         <Footer />
// //       </div>
// //     </Router>
// //   );
// // }
// import React from "react";
// import UserCard from "./UserCard";

// const App = () => {
//   const users = [
//     { id: 1, name: "Alice Johnson", email: "alice@example.com", age: 25 },
//     { id: 2, name: "Bob Smith", email: "bob@example.com", age: 30 },
//     { id: 3, name: "Charlie Davis", email: "charlie@example.com", age: 28 },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">User List</h1>
//       <div className="flex flex-wrap justify-center">
//         {users.map((user) => (
//           <UserCard
//             key={user.id}
//             name={user.name}
//             email={user.email}
//             age={user.age}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;
// import React, { useState, useEffect } from "react";

// const App = () => {
  
//   const [theme, setTheme] = useState("light");

  
//   const [seconds, setSeconds] = useState(0);

  
//   const colors = ["red", "green", "blue", "orange", "purple"];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSeconds((prev) => prev + 1);
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);


//   const toggleTheme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };

  
//   const appStyle = {
//     backgroundColor: theme === "light" ? "#ffffff" : "#222222",
//     color: theme === "light" ? "#000000" : "#ffffff",
//     minHeight: "100vh",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     justifyContent: "center",
//     transition: "all 0.3s ease",
//   };

//   const buttonStyle = {
//     padding: "10px 20px",
//     margin: "20px",
//     borderRadius: "8px",
//     border: "none",
//     cursor: "pointer",
//     backgroundColor: theme === "light" ? "#444" : "#ddd",
//     color: theme === "light" ? "#fff" : "#000",
//   };

//   const indicatorStyle = {
//     marginTop: "20px",
//     padding: "20px",
//     borderRadius: "50%",
//     width: "100px",
//     height: "100px",
//     backgroundColor: colors[Math.floor(seconds / 5) % colors.length],
//     color: theme === "light" ? "#000" : "#fff",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     fontWeight: "bold",
//     fontSize: "18px",
//     transition: "background-color 0.5s ease",
//   };

//   return (
//     <div style={appStyle}>
//       <h1>Theme & Timer Demo</h1>
//       <button onClick={toggleTheme} style={buttonStyle}>
//         Switch to {theme === "light" ? "Dark" : "Light"} Theme
//       </button>
//       <div style={indicatorStyle}>{seconds}s</div>
//     </div>
//   );
// };

// export default App;

// import React, { createContext, useContext, useState } from "react";
// import "./App.css";


// const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState({ isLoggedIn: false, name: "" });

//   const login = (name) => setUser({ isLoggedIn: true, name });
//   const logout = () => setUser({ isLoggedIn: false, name: "" });

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// const Navbar = () => {
//   const { user, login, logout } = useContext(AuthContext);

//   return (
//     <nav style={{ padding: "1rem", background: "#eee", marginBottom: "1rem" }}>
//       {user.isLoggedIn ? (
//         <button onClick={logout}>Logout</button>
//       ) : (
//         <button onClick={() => login("Alice")}>Login</button>
//       )}
//     </nav>
//   );
// };

// const Dashboard = () => {
//   const { user } = useContext(AuthContext);
  
//   return (
//     <div style={{ padding: "1rem" }}> 
//       {user.isLoggedIn ? (
//         <h2 style={{ color: "green" }}>Welcome, {user.name}!</h2>
//       ) : (
//         <h2 style={{ color: "red" }}>Please log in</h2>
//       )}
//     </div>
//   );
// };


// function App() {
//   return (
//     <AuthProvider>
//       <Navbar />
//       <Dashboard />
//     </AuthProvider>
//   );
// }

// export default App;
// import React from "react";
import React from "react";
import ChildrenForRedux from "./ChildrenForRedux.js";
import { Provider } from "react-redux";
import { store } from "./StoreRedux.js";

function App(){

    return(
      <>
      <Provider store={store}>
      <ChildrenForRedux/>
      </Provider>
      </>
    )
}
export default App;
// updated to bitbucket

