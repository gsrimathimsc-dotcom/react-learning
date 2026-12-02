import React from "react";

export const Header = () => {
  return React.createElement(
    "div",
    { className: "header" },
    React.createElement("h1", { className: "bannerText" }, "SRIMATHI"),
    React.createElement("p", { className: "slogan" }, "Learn More Be Smart"),
    React.createElement("h2", { className: "slogan1" }, "Hi! Welcome")
  );
};
/*export const Header = () => {
  return (
    <>
      <div>
        <h1 className="bannerText">Srimathi</h1>
        <p className="slogan">Learn More Be Smart</p>
        <h2>Hi! Welcome</h2>
      </div>
    </>
  );
};
*/

