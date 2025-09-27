import React, { useState } from "react";
import Product from "./Product";
import Cart from "./Cart";

const Medicines = ({ cart, setCart }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const medicines = [
    { name: "Paracetamol", category: "Pain Relief", description: "Pain reliever and fever reducer", price: 5 },
    { name: "Ibuprofen", category: "Pain Relief", description: "Anti-inflammatory pain reliever", price: 10 },
    { name: "Aspirin", category: "Pain Relief", description: "Reduces pain, fever, and inflammation", price: 7 },
    { name: "Amoxicillin", category: "Antibiotics", description: "Antibiotic for bacterial infections", price: 12 },
    { name: "Azithromycin", category: "Antibiotics", description: "Used to treat chest and throat infections", price: 14 },
    { name: "Ciprofloxacin", category: "Antibiotics", description: "Broad-spectrum antibiotic", price: 18 },
    { name: "Vitamin C", category: "Vitamins", description: "Boosts immunity and energy", price: 15 },
    { name: "Vitamin D3", category: "Vitamins", description: "Supports bone health", price: 20 },
    { name: "Multivitamins", category: "Vitamins", description: "Daily essential vitamins & minerals", price: 25 },
    { name: "Cough Syrup", category: "Cold & Flu", description: "Relief for dry cough and sore throat", price: 8 },
    { name: "Decongestant", category: "Cold & Flu", description: "Relieves nasal congestion", price: 9 },
    { name: "Antihistamine", category: "Cold & Flu", description: "Relief for allergies and sneezing", price: 11 },
    { name: "Antacid", category: "Digestive", description: "Relief for heartburn and indigestion", price: 6 },
    { name: "Probiotics", category: "Digestive", description: "Supports gut health and digestion", price: 16 },
    { name: "ORS Solution", category: "Digestive", description: "Rehydrates body during diarrhea", price: 4 },
  ];

  const categories = ["All", "Pain Relief", "Antibiotics", "Vitamins", "Cold & Flu", "Digestive"];

  const addToCart = (medicine) => setCart([...cart, medicine]);

  // Filter products
  const filteredMedicines =
    selectedCategory === "All"
      ? medicines
      : medicines.filter((med) => med.category === selectedCategory);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {/* Sidebar - Categories */}
      <aside className="bg-white shadow-md rounded-2xl p-4 h-fit sticky top-24">
        <h3 className="text-xl font-bold mb-4 text-indigo-700">Categories</h3>
        <ul className="space-y-3">
          {categories.map((cat, idx) => (
            <li
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`cursor-pointer px-3 py-2 rounded-lg transition ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white font-semibold"
                  : "hover:bg-indigo-100 text-gray-700"
              }`}
            >
              {cat}
            </li>
          ))}
        </ul>
      </aside>

      {/* Product Grid */}
      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMedicines.map((med, index) => (
          <Product key={index} medicine={med} addToCart={addToCart} />
        ))}
      </div>

      {/* Cart Section */}
      <Cart cart={cart} />
    </div>
  );
};

export default Medicines;
