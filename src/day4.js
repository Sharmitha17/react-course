
// import React from "react";
// // let a=5
// switch(a)
// {
//     case 1:{
//          console.log("Monday");
//     }
//     break;
     
//      case 2:{
//          console.log("Tuesday");
//     }
//     break;

//      case 3:{
//          console.log("Wednesday");
//     }
//     break;

//      case 4:{
//          console.log("Thursday");
//     }
//     break;

//      case 5:{
//          console.log("Friday");
//     }
//     break;

//      case 6:{
//          console.log("saturday");
//     }
//     break;

//      case 7:{
//          console.log("Sunday");
//     }
//     break;

// }
//  let y=50;
// let b=2;
// let sum= y+b;

//     console.log(sum);

// if (sum>50)
// {
//   let c=6;

//     switch(c)
//     {
//     case 1:{
//          console.log("Monday");
//     }
//     break;
     
//      case 2:{
//          console.log("Tuesday");
//     }
//     break;

//      case 3:{
//          console.log("Wednesday");
//     }
//     break;

//      case 4:{
//          console.log("Thursday");
//     }
//     break;

//      case 5:{
//          console.log("Friday");
//     }
//     break;

//      case 6:{
//          console.log("saturday");
//     }
//     break;

//      case 7:{
//          console.log("Sunday");
//     }
//     break;

// }
// }
// function day4(){

// }
// var a=3;
// function add(a)
// {
// console.log("this is for add",a);
// }
// export default day4;
// import React, { Component } from "react";

// class Counter extends Component {
//   constructor(props) {
//     super(props);
//     this.state = { count: 0 };
//   }

//   increment = () => {
//     this.setState({ count: this.state.count + 10 });
//   };

//   render() {
//     return (
//       <div>
//         <h2>Class Counter: {this.state.count}</h2>
//         <button onClick={this.increment}>+10</button>
//       </div>
//     );
//   }
// }

// export default Counter;
// import React, { Component } from 'react';

// class UserInfo extends Component {
//   // Constructor to initialize state
//   constructor(props) {
//     super(props);
//     this.state = {
//       name: 'Sharmi',
//       age: 19
//     };
//   }

//   render() {
//     return (
//       <div>
//         <h1>Name: {this.state.name}</h1>
//         <h2>Age: {this.state.age}</h2>
//       </div>
//     );
//   }
// }

// export default UserInfo;
// import { useState } from "react";

// export default function App() {
//   const [name, setName] = useState("");
//   const [color, setColor] = useState("");

//   return (
//     <div className="p-6 max-w-md mx-auto">
//       <h2 className="text-xl font-bold mb-4">React onChange Example</h2>

//       {/* Input field */}
//       <label className="block mb-2">
//         Enter your name:
//         <input
//           type="text"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="border p-2 rounded w-full mt-1"
//         />
//       </label>
//       <p className="mb-4">You typed: {name}</p>

//       {/* Dropdown */}
//       <label className="block mb-2">
//         Choose a color:
//         <select
//           value={color}
//           onChange={(e) => setColor(e.target.value)}
//           className="border p-2 rounded w-full mt-1"
//         >
//           <option value="">--Select--</option>
//           <option value="Red">Red</option>
//           <option value="Blue">Blue</option>
//           <option value="Green">Green</option>
//         </select>
//       </label>
//       <p>You selected: {color}</p>
//     </div>
//   );
// }
// import { useState } from 'react';

// function JSForm() {
//   const [user, setUser] = useState('');

//   function handleChangeUserName(e) {
//     console.log(e.target.value);
//     setUser(e.target.value);
//   }

//   function handleChangePass(e) {
//     console.log(e.target.value);
//   }

//   return (
//     <>
//       <form action="">
//         USERNAME:
//         <input 
//           type="text" 
//           name="username" 
//           onChange={handleChangeUserName} 
//         />
//         <br />
//         <br />
//         PASSWORD:
//         <input 
//           type="password" 
//           name="pass" 
//           onChange={handleChangePass} 
//         />
//         <br />
//         <button type="submit">Submit</button>
//       </form>
//       <h1>Hi {user}</h1>
//     </>
//   );
// }

// export default JSForm;
import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted: " + JSON.stringify(form, null, 2));
  };

  return (
    <>
      {/* Embedded CSS */}
      <style>{`
        body {
          font-family: Arial, sans-serif;
          background: #eff8bbff;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .form-container {
          background: #ace4f6ff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          width: 350px;
        }
        .form-container h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #6b4444ff;
        }
        .form-group {
          margin-bottom: 15px;
        }
        label {
          display: block;
          margin-bottom: 6px;
          font-weight: bold;
          color: #444;
        }
        input, select, textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
          transition: border-color 0.3s;
        }
        input:focus, select:focus, textarea:focus {
          border-color: #ae2685ff;
          outline: none;
        }
        button {
          width: 100%;
          padding: 12px;
          background: #eca0e6ff;
          border: none;
          border-radius: 8px;
          color: white;
          font-size: 16px;
          cursor: pointer;
          transition: background 0.3s;
        }
        button:hover {
          background: #0056b3;
        }
      `}</style>

      {/* Form */}
      <div className="form-container">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="">Select role</option>
              <option value="student">Student</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
            </select>
          </div>

          <div className="form-group">
            <label>About You</label>
            <textarea
              name="message"
              rows="3"
              value={form.message}
              onChange={handleChange}
              placeholder="Write something..."
            />
          </div>

          <button type="submit">Register</button>
        </form>
      </div>
    </>
  );
}
