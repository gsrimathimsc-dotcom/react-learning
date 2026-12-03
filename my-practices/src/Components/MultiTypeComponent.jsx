import PropTypes from "prop-types"

const MultiTypeComponent = (props) => {
  return (
    <div>
        <p>MultiTypeComponent{props.value}</p>
        </div>
  )
}
MultiTypeComponent.propTypes= {
value:PropTypes.oneOfType([PropTypes.string,PropTypes.number])
};
export default MultiTypeComponent