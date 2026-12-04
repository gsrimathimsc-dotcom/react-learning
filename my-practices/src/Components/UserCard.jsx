import PropTypes from "prop-types";
const userData = [
  {
    name: "Srimathi",
    city: "Thanjavur",
    description: "Cyber Security",
    skills: [
      "ASP.NET",
      "JAVA",
      "DATA SCIENCE",
      "SPRING BOOT",
      "PROMPT ENGINEERING",
    ],
    online: true,
    profile: "/images/2.jpg",
  },
  {
    name: "Devi",
    city: "Belgium",
    description: "Front End Developer",
    skills: [
      "UI/UX",
      "ASP.NET",
      "DATA SCIENCE",
      "SPRING BOOT",
      "PROMPT ENGINEERING",
    ],
    online: true,
    profile: "/images/1.jpg",
  },
  {
    name: "Vedarth",
    city: "Bengaluru",
    description: "DataBase Administrator",
    skills: ["DATA SCIENCE", "Oracle", "PROMPT ENGINEERING", "PostgreSQL"],
    online: true,
    profile: "/images/3.jpg",
  },
  {
    name: "Lakshana",
    city: "Chennai",
    description: "Tester",
    skills: [
      "UI/UX",
      "ASP.NET",
      "JAVA",
      "DATA SCIENCE",
      "SPRING BOOT",
      "PROMPT ENGINEERING",
    ],
    online: false,
    profile: "/images/4.jpg",
  },
  {
    name: "Sakthi",
    city: "Coimbatore",
    description: "Front End Developer",
    skills: [
      "UI/UX",
      "ASP.NET",
      "DATA SCIENCE",
      "SPRING BOOT",
      "PROMPT ENGINEERING",
    ],
    online: true,
    profile: "/images/5.jpg",
  },
  {
    name: "Harnitha",
    city: "Belgium",
    description: "Full Satck Developer",
    skills: [
      "UI/UX",
      "ASP.NET",
      "JAVA",
      "DATA SCIENCE",
      "SPRING BOOT",
      "PROMPT ENGINEERING",
    ],
    online: true,
    profile: "/images/6.jpg",
  },
];
function User(props) {
  return (
    <div className="card-container">
      <span className={props.online ? "pro online" : "pro offline"}>
        {props.online ? "ONLINE" : "OFFLINE"}
      </span>
      <img className="user-img" src={props.profile} alt="user" />
      <h3>{props.name}</h3>
      <h3>{props.city}</h3>
      <p>{props.description}</p>

      <div className="buttons">
        <button className="primary">Message</button>
        <button className="primary outline">Following</button>
      </div>

      <div className="skills">
        <h3>SKILLS</h3>
        <ul>
          {props.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export const UserCard = () => {
  return (
    <div className="card-grid">
      {userData.map((user, index) => (
        <User
          key={index}
          name={user.name}
          city={user.city}
          description={user.description}
          online={user.online}
          profile={user.profile}
          skills={user.skills}
        />
      ))}
    </div>
  );
};
User.propTypes={
  name:PropTypes.string.isRequired,
  city:PropTypes.string.isRequired,
  description:PropTypes.string.isRequired,
  skills:PropTypes.arryOf(PropTypes.string).isRequired,
  online:PropTypes.bool.isRequired,
  profile:PropTypes.string.isRequired,


};
