import React, { useState } from "react";
import About from "./components/About";

const App = () => {
  const [count, setCount] = useState(0);

  const [user, setUser] = useState({
    name: "ramiz",
    age: 20,
  });

  const changeUser = () => {
    setUser({
      name: "raza",
      age: 21,
    });
  }

  const changeAge = () => {
    setUser((prev) => ({
      ...prev,
      age: prev.age + 1,
    }));
  }

  console.log("App rendered");
  return (
    <>
      <h2>Counter: {count}</h2>
      <button
        className="bg-blue-500 p-1 rounded"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>

      <About user={user}/>
    </>
  );
};

export default App;
