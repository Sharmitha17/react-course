// import React from "react";

// const Cart = ({ cart }) => (
//   <div className="border rounded-2xl shadow-xl p-6 bg-white sticky top-24">
//     <h2 className="text-2xl font-bold mb-4 text-indigo-800 flex items-center gap-2">
//       🛒 Cart
//     </h2>
//     {cart.length === 0 ? (
//       <p className="text-gray-500 italic">Your cart is empty.</p>
//     ) : (
//       <ul className="space-y-3">
//         {cart.map((item, index) => (
//           <li
//             key={index}
//             className="flex justify-between items-center bg-gray-50 p-3 rounded-lg shadow-sm border hover:bg-gray-100 transition"
//           >
//             <span className="font-medium text-gray-800">{item.name}</span>
//             <span className="font-semibold text-blue-700">${item.price}</span>
//           </li>
//         ))}
//       </ul>
//     )}
//     <hr className="my-4 border-gray-300" />
//     <p className="font-bold text-lg text-gray-800 text-right">
//       Total:{" "}
//       <span className="text-green-600">
//         ${cart.reduce((total, item) => total + item.price, 0)}
//       </span>
//     </p>
//     <button
//       disabled={cart.length === 0}
//       className="mt-4 w-full bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-2 rounded-xl shadow-md hover:from-indigo-700 hover:to-indigo-900 transition disabled:opacity-50"
//     >
//       Checkout
//     </button>
//   </div>
// );

// export default Cart;
import React from "react";

export default function Cart({ state, dispatch }) {
    // quick runtime guard: ensure dispatch exists
    if (!dispatch) {
        return <div style={{ color: "red" }}>No dispatch passed to Cart — check App props</div>;
    }

    return (
        <div>


            <div style={{ marginTop: 12 }}>
                <button
                    type="button"                     // important if inside any <form>
                    onClick={() => {
                        console.log("CLEAR click");
                        dispatch({ type: "CLEAR" });
                    }}
                    style={{ background: "blue", color: "white", padding: "8px 12px", border: "none", borderRadius: 4 }}
                >
                    CLEAR
                </button>
            </div>
        </div>
    );
}


