import PropTypes from "prop-types";

export const FunctionSample = ({ handleClick }) => {
  return (
    <div>
      <h2>FunctionSample</h2>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
};

FunctionSample.propTypes = {
  handleClick: PropTypes.func.isRequired,
};