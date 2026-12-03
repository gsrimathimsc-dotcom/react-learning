import PropTypes from "prop-types";

export const OneofSample = (props) => {
  const { color } = props;
  return (
    <div style={{ backgroundColor: color, padding: "20px" }}>
      <p>OneOfSample{color}</p>
    </div>
  );
};
OneofSample.propTypes = {
  color: PropTypes.oneOf(["red", "blue", "green"]).isRequired,
};
