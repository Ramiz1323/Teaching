import React from "react";

const About = () => {
  console.log("About Rendered");
  return (
    <>
      <h1>About Component</h1>
    </>
  );
};

export default React.memo(About);
