function CardWrapper({ title, footer, children, style, ...rest }) {
  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "15px",
    margin: "15px 0",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    backgroundColor: "#ffffff"
  };

  return (
    <div style={{ ...cardStyle, ...style }} {...rest}>
      <h2 style={{ marginTop: 0, color: "#1976d2" }}>{title}</h2>

      <div>{children}</div>

      {footer && (
        <div style={{ borderTop: "1px solid #eee", marginTop: "10px", paddingTop: "8px" }}>
          {footer}
        </div>
      )}
    </div>
  );
}

export default CardWrapper;
