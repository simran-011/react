import Product from './product.jsx'
function ProductTab() {
  let styles = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div style={styles}>
      <Product title="Logitech MX Master" idx={0} />
      <Product title="Apple Pencil(2nd Gen)" idx={1} />
      <Product title="Zebronics Zeb-TransFormer" idx={2} />
    </div>
  )
}

export default ProductTab;
