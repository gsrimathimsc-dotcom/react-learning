import { useState } from "react";

export const RegForm = () => {
  const [user, setUser] = useState({
    name: "Srimathi",
    age: 30,
    gender: "Female",
    isMarried: true,
  });
  return (
    <>
      <div className="reg-card">
        <h2>RegForm</h2>
        <table className="table reg-table">
          <tbody>
            <tr>
              <td>Name</td>
              <td>{user.name}</td>
            </tr>
            <tr>
              <td>Age</td>
              <td>{user.age}</td>
            </tr>
            <tr>
              <td>Gender</td>
              <td>{user.gender}</td>
            </tr>
            <tr>
              <td>Martial status:</td>
              <td>{user.isMarried ? "Married" : "Not Married"}</td>
            </tr>
          </tbody>
        </table>
        <form>
          <input type="text" placeholder="Full Name" />
          <input type="number" placeholder="Enter age" />
          <div className="gender">
            <label htmlFor="male">
              <input
                type="radio"
                name="gender"
                id="male"
                checked={user.gender == "Male"}
              />
              Male
            </label>
            <label htmlFor="female">
              <input
                type="radio"
                name="gender"
                id="female"
                checked={user.gender == "Female"}
              />
              Female
            </label>
          </div>
          <div className="married">
            <label htmlFor="isMarried">
              <input type="checkbox" id="isMarried" checked={user.isMarried} />
              Is Married
            </label>
          </div>
        </form>
      </div>
    </>
  );
};
