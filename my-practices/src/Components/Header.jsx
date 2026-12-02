export const Header = () => {
  let customc1 = "code";
  const isLoggedIn = false;
  const greeting = isLoggedIn ? (
    <p>Welcome Back</p>
  ) : (
    <p>Plaese LogIn to Continue</p>
  );
  const items = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5", "Item 6"];

  return (
    <>
      <div>
        <h1 className="bannerText">Srimathi</h1>
        <p className="slogan">Learn More Be Smart</p>
        <h2>Hi! Welcome</h2>
        <p>25+ 45 = {25 + 45}</p>
        <p className={customc1} style={{ fontSize: "30px" }}>
          {" "}
          HELLO : {10 + 108900}
        </p>
        {greeting}
         <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      </div>
    </>
  );
};

/*import React from "react";

export const Header = () => {
  return React.createElement(
    "div",
    { className: "header" },
    React.createElement("h1", { className: "bannerText" }, "SRIMATHI"),
    React.createElement("p", { className: "slogan" }, "Learn More Be Smart"),
    React.createElement("h2", { className: "slogan1" }, "Hi! Welcome")
  );
};
*/
