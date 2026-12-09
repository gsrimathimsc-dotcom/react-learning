import PropTypes from "prop-types";

export function Child({ user }) {
  return (
    <div>
      <h4>Child</h4>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

Child.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
  }).isRequired,
};
