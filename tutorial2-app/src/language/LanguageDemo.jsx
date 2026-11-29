import { LanguageProvider, useLanguage } from "./LanguageContext";

const box = {
  border: "1px solid #ccc",
  borderRadius: "6px",
  padding: "10px",
  margin: "10px 0",
};

const products = [
  { id: 1, name: "Teddy Bear 🧸", price: 499 },
  { id: 2, name: "RC Car 🚗", price: 1299 },
];

function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div>
      {t.language}:{" "}
      {["en", "ta", "hi"].map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          style={{
            marginRight: "5px",
            fontWeight: lang === code ? "bold" : "normal",
            backgroundColor: lang === code ? "#1976d2" : "#eee",
            color: lang === code ? "white" : "black",
          }}
        >
          {code === "en" ? "English" : code === "ta" ? "தமிழ்" : "हिन्दी"}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { t } = useLanguage();
  return (
    <div
      style={{
        backgroundColor: "#e3f2fd",
        padding: "10px",
        borderRadius: "6px",
      }}
    >
      <h2 style={{ margin: "0 0 8px" }}>{t.welcome}</h2>
      <LanguageSwitcher />
    </div>
  );
}

function ProductCard({ product }) {
  const { t } = useLanguage();
  return (
    <div style={{ ...box, width: "180px" }}>
      <h4 style={{ margin: "0 0 5px" }}>{product.name}</h4>
      <p style={{ margin: "0 0 8px" }}>
        {t.price}: ₹{product.price}
      </p>
      <button>{t.addToCart}</button>
    </div>
  );
}

function ProductSection({ title }) {
  const { t, lang } = useLanguage();
  return (
    <div style={box}>
      <h3 style={{ marginTop: 0 }}>
        {title} - {t.products} <small>({lang})</small>
      </h3>
      <div style={{ display: "flex", gap: "10px" }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

function NoProviderExample() {
  const { t, setLang } = useLanguage();
  return (
    <div style={{ ...box, borderColor: "orange" }}>
      <p>
        Without a Provider: <b>{t.welcome}</b> (the default English)
      </p>
      <button onClick={() => setLang("ta")}>Try switching to Tamil</button>
      <p>
        <small>
          Nothing happens (check the console). The default setLang is only a
          placeholder.
        </small>
      </p>
    </div>
  );
}

function LanguageDemo() {
  return (
    <div>
      <h3>1. Default Value (no Provider)</h3>
      <NoProviderExample />

      <h3>2 & 3. Provider + Update from Child + Nested Provider</h3>
      <LanguageProvider initialLang="en">
        <Header />
        <ProductSection title="Main Shop" />

        <div
          style={{
            border: "2px dashed #6a1b9a",
            padding: "8px",
            borderRadius: "6px",
          }}
        >
          <p style={{ margin: "0 0 5px", color: "#6a1b9a" }}>
            <b>🟣 Hindi corner:</b> its own nested Provider, with its own
            switcher
          </p>
          <LanguageProvider initialLang="hi">
            <LanguageSwitcher />
            <ProductSection title="Special Section" />
          </LanguageProvider>
        </div>
      </LanguageProvider>
    </div>
  );
}

export default LanguageDemo;
