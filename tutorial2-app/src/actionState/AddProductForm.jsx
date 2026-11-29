// AddProductForm.jsx
import { useActionState } from "react";
import { saveProduct } from "./fakeApi";
import SubmitButton from "./SubmitButton";

const initialState = {
  errors: {},
  message: "",
  fields: { name: "", price: "", category: "Soft Toys" },
  products: [],
};

async function addProductAction(previousState, formData) {
  // 1. Read all the fields
  const fields = {
    name: formData.get("name").trim(),
    price: formData.get("price"),
    category: formData.get("category"),
  };

  // 2. Validate each field
  const errors = {};
  if (fields.name.length < 3) errors.name = "Name must be at least 3 letters";
  if (!fields.price || Number(fields.price) <= 0)
    errors.price = "Price must be more than 0";

  if (Object.keys(errors).length > 0) {
    // Return the errors AND the typed values, so the user doesn't lose them
    return { ...previousState, errors, fields, message: "" };
  }

  // 3. Save to the "server"
  const saved = await saveProduct({ ...fields, price: Number(fields.price) });

  // 4. Success: clear the form and add the product to the list
  return {
    errors: {},
    message: `✅ "${saved.name}" added successfully`,
    fields: initialState.fields,
    products: [...previousState.products, saved],
  };
}

function AddProductForm() {
  const [state, formAction, isPending] = useActionState(
    addProductAction,
    initialState,
  );

  const inputStyle = (hasError) => ({
    padding: "6px",
    width: "220px",
    border: hasError ? "2px solid red" : "1px solid #ccc",
  });

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <form action={formAction}>
        <div style={{ marginBottom: "8px" }}>
          <input
            name="name"
            placeholder="Product name"
            defaultValue={state.fields.name}
            style={inputStyle(state.errors.name)}
          />
          {state.errors.name && (
            <div style={{ color: "red", fontSize: "13px" }}>
              {state.errors.name}
            </div>
          )}
        </div>

        <div style={{ marginBottom: "8px" }}>
          <input
            name="price"
            type="number"
            placeholder="Price"
            defaultValue={state.fields.price}
            style={inputStyle(state.errors.price)}
          />
          {state.errors.price && (
            <div style={{ color: "red", fontSize: "13px" }}>
              {state.errors.price}
            </div>
          )}
        </div>

        <div style={{ marginBottom: "8px" }}>
          <select name="category" defaultValue={state.fields.category}>
            <option>Soft Toys</option>
            <option>Vehicles</option>
            <option>Educational</option>
          </select>
        </div>

        <SubmitButton label="➕ Add Product" pendingLabel="Saving..." />
      </form>

      {state.message && !isPending && (
        <p style={{ color: "green" }}>{state.message}</p>
      )}

      <h4>Products ({state.products.length})</h4>
      {state.products.length === 0 ? (
        <p style={{ color: "gray" }}>No products yet</p>
      ) : (
        <ul>
          {state.products.map((p) => (
            <li key={p.id}>
              {p.name} - ₹{p.price} ({p.category})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AddProductForm;
