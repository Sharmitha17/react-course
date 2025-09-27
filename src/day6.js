// import React, { useState, useRef } from 'react';

// function State() {
//   const [open, setOpen] = useState(1);
//   const timerRef = useRef(null);

//   function clickable() {
//     setOpen(open + 1);

//     console.log("Hello without delay");

//     timerRef.current = setTimeout(() => {
//       console.log("Hello with delay");
//     }, 5000);

//     console.log("Hello before timeout");
//   }

//   function timeoutFunction() {
//     if (timerRef.current) {
//       clearTimeout(timerRef.current);
//       console.log("Timeout cleared");
//     }
//   }

//   return (
//     <>
//       <h1>{open}</h1>
//       <button onClick={clickable}>Open</button>
//       <button onClick={timeoutFunction}>Cancel timeout</button>
//     </>
//   );
// }
// const [open, setOpen] = useState(1);
// const timeRef==useRef=(null);


// export default State;

// import { useEffect, useState } from 'react';

// const OTP = () => {
//   const [count, setCount] = useState<number>(0);

//   useEffect(() => {
//     console.log("Count changed for count");
//   }, [count]);

//   function alertMsg(): void {
//     setCount(count + 1);
//     alert(`${count}`);
//   }

//   return (
//     <>
//       <button onClick={alertMsg}>Alert and count</button>
//     </>
//   );
// };

// export default OTP;
import React, { useState } from "react";

export default function ResultCalculator() {
  const [totalStudents, setTotalStudents] = useState("");
  const [passedStudents, setPassedStudents] = useState("");

  const calculatePercentages = () => {
    if (!totalStudents || !passedStudents || passedStudents > totalStudents) {
      return { passPercent: 0, failPercent: 0 };
    }
    const passPercent = (passedStudents / totalStudents) * 100;
    const failPercent = 100 - passPercent;
    return { passPercent, failPercent };
  };

  const { passPercent, failPercent } = calculatePercentages();

  return (
    <div className="p-6 text-center">
      <h1 className="text-xl font-bold mb-4">Exam Results Calculator</h1>

      <input
        type="number"
        placeholder="Enter total students"
        value={totalStudents}
        onChange={(e) => setTotalStudents(Number(e.target.value))}
        className="border p-2 m-2 rounded"
      />

      <input
        type="number"
        placeholder="Enter passed students"
        value={passedStudents}
        onChange={(e) => setPassedStudents(Number(e.target.value))}
        className="border p-2 m-2 rounded"
      />

      {totalStudents && passedStudents !== "" && (
        <div className="mt-4">
          <p>Total Students: {totalStudents}</p>
          <p>Passed Students: {passedStudents}</p>
          <p>Failed Students: {totalStudents - passedStudents}</p>
          <p className="text-green-600 font-semibold">
            Pass Percentage: {passPercent.toFixed(2)}%
          </p>
          <p className="text-red-600 font-semibold">
            Fail Percentage: {failPercent.toFixed(2)}%
          </p>
        </div>
      )}
    </div>
  );
}