import PropTypes from "prop-types";
import { Child } from "./Child";

export function Parent({ user }) {
  return (
    <div style={{ border: "2px solid green", padding: "10px" }}>
      <h3>Parent</h3>
      <Child user={user} />
    </div>
  );
}

Parent.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
  }).isRequired,
};
