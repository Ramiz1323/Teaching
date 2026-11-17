import React, { useState } from "react";
import About from "./components/About";

const App = () => {
  const [count, setCount] = useState(0);

  const [user, setUser] = useState({
    name: "Ramiz",
    age: 25,
    id: 1,
  });

  const [pornstar, setPornstar] = useState("Sunny Leone");

  const changePornstar = () => {
    let arr = [
      "Sunny Leone",
      "Mia Khalifa",
      "Lisa Ann",
      "Jenna Jameson",
      "Riley Reid",
    ];
    setPornstar(arr[Math.floor(Math.random() * arr.length)]);
    console.log(pornstar);
  };

  console.log("App Rendered");
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white ">
      <h1 className="text-3xl font-bold mb-4">App Component</h1>
      <h2>Counter: {count}</h2>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-300 active:scale-95"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>

      <h2>Pornstar: {pornstar}</h2>
      <button
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors duration-300 active:scale-95 mt-4"
        onClick={changePornstar}
      >
        Change Pornstar
      </button>

      <About count={count} user={user} setUser={setUser} pornstar={pornstar} />
    </div>
  );
};

export default App;
