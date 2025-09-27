// // import React, { useState } from "react";

// // function SimpleLogin() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [cPassword, setCPassword] = useState("");
// //   const [error, setError] = useState({});


// //   const handleSubmit = (e) => {
// //     const emailRegex=
// //     const passwordRegex=/^[a-zA-Z0-9._%+-]{8,}$/;
// //     e.preventDefault();

// //     let newError = {};
// //     console.log(email, password, error)
// //     if (!email) {
// //       console.log("Error : Email is required")
// //       newError.email = "Email is required";
// //     }
// //     if (!password) {
// //       console.log("Error: Enter the password")
// //       // setPassword(newError.password="Password is required")
// //       newError.password = "Password is required"
// //     }
// //     else if (password.length <= 5) newError.passwordLength = " Enter 6 char/digits Password "
// //     if (password != cPassword) newError.passwordConfirm = "Password does not match"
// //     setError(newError);
// //     console.log(error);
// //   };

// //   return (
// //     <form onSubmit={handleSubmit}>
// //       <h2>Login Form</h2>

// //       <input
// //         type="text"
// //         placeholder="Enter Email"
// //         value={email}
// //         onChange={(e) => setEmail(e.target.value)}
// //       />
// //       <br /><br />
// //       {error && <p style={{ color: 'red' }}>{error.email}</p>}


// //       <input
// //         type="password"
// //         placeholder="Enter Password"
// //         value={password}
// //         onChange={(e) => setPassword(e.target.value)}
// //       />
// //       <br /><br />
// //       {/* {error && <p style={{ color: "red" }}>{error}</p>}
// //       <br /> */}
// //       {error && <p style={{ color: 'red' }}>{error.password}</p>}
// //       {error && <p style={{ color: 'red' }}>{error.passwordLength}</p>}
// //       <input
// //         type="password"
// //         placeholder="confirm Password"
// //         value={cPassword}
// //         onChange={(e) => setCPassword(e.target.value)}

// //       />
// //       <br /><br />
// //       {error && <p style={{ color: 'red' }}>{error.passwordConfirm}</p>}


// //       <button type="submit">Login</button>
// //     </form>
// //   );
// // }

// // export default SimpleLogin;
// import React from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import InputField from "./InputField";

// // Validation schema
// const schema = yup.object().shape({
//   username: yup
//     .string()
//     .min(3, "Username must be more than 2 characters")
//     .matches(/@/, "Username must contain '@'")
//     .required("Username is required"),
//   email: yup
//     .string()
//     .email("Invalid email format")
//     .required("Email is required"),
//   password: yup
//     .string()
//     .min(9, "Password must be more than 8 characters")
//     .matches(
//       /^[0-9!@#$%^&*(),.?":{}|<>]+$/,
//       "Password must contain only numbers and special characters"
//     )
//     .required("Password is required"),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref("password")], "Passwords must match")
//     .required("Confirm password is required"),
//   age: yup
//     .number()
//     .typeError("Age must be a number")
//     .min(17, "Must be above 16 to access the page")
//     .required("Age is required"),
// });

// const RegistrationForm = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({ resolver: yupResolver(schema) });

//   const onSubmit = (data) => {
//     console.log("Form Data:", data);
//     alert("Registration Successful!");
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="bg-white shadow-lg rounded-2xl p-6 max-w-md mx-auto"
//     >
//       <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

//       <InputField
//         label="Username"
//         type="text"
//         name="username"
//         register={register}
//         error={errors.username}
//       />

//       <InputField
//         label="Email"
//         type="email"
//         name="email"
//         register={register}
//         error={errors.email}
//       />

//       <InputField
//         label="Password"
//         type="password"
//         name="password"
//         register={register}
//         error={errors.password}
//       />

//       <InputField
//         label="Confirm Password"
//         type="password"
//         name="confirmPassword"
//         register={register}
//         error={errors.confirmPassword}
//       />

//       <InputField
//         label="Age"
//         type="number"
//         name="age"
//         register={register}
//         error={errors.age}
//       />

//       <div className="flex justify-between mt-4">
//         <button
//           type="submit"
//           className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg"
//         >
//           Register
//         </button>
//         <button
//           type="button"
//           onClick={() => alert("Redirecting to Login...")}
//           className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg"
//         >
//           Login
//         </button>
//       </div>
//     </form>
//   );
// };

// export default RegistrationForm;
import React, { useState } from "react";

export default function RegistrationPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
  });

  const [errors, setErrors] = useState({});

  // Regex patterns
  const usernamePattern = /^@[A-Za-z0-9]{2,}$/; // Starts with @, at least 3 chars total
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordPattern = /^[A-Za-z0-9!@#$%^&*]{8,}$/; // >8 chars, letters, numbers, special chars

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // Username validation
    if (!formData.username) newErrors.username = "Username is required";
    else if (!usernamePattern.test(formData.username))
      newErrors.username = "Username must start with @ and have at least 3 characters";

    // Email validation
    if (!formData.email) newErrors.email = "Email is required";
    else if (!emailPattern.test(formData.email))
      newErrors.email = "Invalid email format";

    // Password validation
    if (!formData.password) newErrors.password = "Password is required";
    else if (!passwordPattern.test(formData.password))
      newErrors.password =
        "Password must be >8 characters, letters, numbers & special chars allowed";

    // Confirm password
    if (formData.confirmPassword !== formData.password)
      newErrors.confirmPassword = "Passwords do not match";

    // Age validation
    if (!formData.age) newErrors.age = "Age is required";
    else if (Number(formData.age) <= 16)
      newErrors.age = "You must be older than 16";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Registration successful!");
      console.log("User Data:", formData);
      // reset form if needed
      setFormData({ username: "", email: "", password: "", confirmPassword: "", age: "" });
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
      <h2 style={{ textAlign: "center" }}>Registration</h2>
      <form onSubmit={handleSubmit}>
        {/* Username */}
        <div style={{ marginBottom: 12 }}>
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="@username"
            style={{ width: "100%", padding: 8 }}
          />
          {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}
        </div>

        {/* Email */}
        <div style={{ marginBottom: 12 }}>
          <label>Email:</label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={{ width: "100%", padding: 8 }}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        {/* Password */}
        <div style={{ marginBottom: 12 }}>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            style={{ width: "100%", padding: 8 }}
          />
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div style={{ marginBottom: 12 }}>
          <label>Confirm Password:</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter password"
            style={{ width: "100%", padding: 8 }}
          />
          {errors.confirmPassword && <p style={{ color: "red" }}>{errors.confirmPassword}</p>}
        </div>

        {/* Age */}
        <div style={{ marginBottom: 12 }}>
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age"
            style={{ width: "100%", padding: 8 }}
          />
          {errors.age && <p style={{ color: "red" }}>{errors.age}</p>}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
          <button
            type="submit"
            style={{ padding: "10px 20px", background: "#0ea5a4", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}
          >
            Register
          </button>
          <button
            type="button"
            style={{ padding: "10px 20px", background: "#64748b", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}
            onClick={() => alert("Redirect to Login page")}
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}
