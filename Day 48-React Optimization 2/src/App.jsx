import React, { useCallback, useState } from "react";
import About from "./components/About";

const App = () => {
  const [count, setCount] = useState(0);

  const greet = useCallback(() => {
    console.log("hello");
  }, []);

  console.log("App Rendered");
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white ">
      <h2>app - {count}</h2>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-300 active:scale-95"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>

      <About greet={greet} />
    </div>
  );
};

export default App;
