import PropTypes from "prop-types";

export const ChildComponents = ({ children }) => {
  return <div>{children}</div>;
};

ChildComponents.propTypes = {
  children: PropTypes.node,
};