import React from "react";

const About = ({ count, user, setUser, pornstar }) => {
  const changeUser = () => {
    setUser({
      name: "John Doe",
    });
    console.log(user);
  };

  console.log("About Rendered");
  return (
    <div>
      <h1 className='text-3xl font-bold mb-4'>About Component</h1>
      <h2>
        User: {user.name}, Age: {user.age}
      </h2>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors duration-300 active:scale-95"
        onClick={changeUser}
      >
        Change User
      </button>
      <h2>Pornstar: {pornstar}</h2>
      <h2>Count: {count}</h2>
    </div>
  );
};

export default React.memo(About, (prev, next) => {
  return prev.user.id === next.user.id;
});
