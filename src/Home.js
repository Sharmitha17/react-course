import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <section className="text-center py-20">
    <h1 className="text-5xl font-extrabold text-blue-800 mb-6">
      Welcome to MediStore
    </h1>
    <p className="text-lg text-gray-700 mb-8 max-w-xl mx-auto">
      Your one-stop online pharmacy for quality medicines, vitamins, and healthcare essentials. 
      Shop with confidence and get fast delivery to your doorstep.
    </p>
    <Link
      to="/medicines"
      className="bg-gradient-to-r from-green-500 to-green-700 text-white px-8 py-3 rounded-xl text-lg font-semibold shadow-md hover:from-green-600 hover:to-green-800 transition"
    >
      Browse Medicines
    </Link>
  </section>
);

export default Home;
