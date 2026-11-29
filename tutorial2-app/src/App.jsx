// App.jsx
import NewsletterForm from "./actionState/NewsletterForm";
import QuantityCounter from "./actionState/QuantityCounter";
import AddProductForm from "./actionState/AddProductForm";

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
        maxWidth: "700px",
        margin: "0 auto",
      }}
    >
      <h1> useActionState (React 19)</h1>

      <h2>1. Newsletter Form</h2>
      <NewsletterForm />

      <h2>2. Quantity Counter (previousState)</h2>
      <QuantityCounter />

      <h2>3. Add Product (field errors)</h2>
      <AddProductForm />
    </div>
  );
}

export default App;
