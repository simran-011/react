import './Product.css';
import Price from './price';
function Product({ title, idx }) {

    let oldPrice = ["1,200", "34,000", "234", "1,200"];
    let newPrice = ["1,300", "23,000", "890", "45,678"];
    let description = [["8,000 DPI","5 programmable buttons"], ["intuitive surface","designed for ipad Pro"], ["designed for ipad Pro","optical Orientation"]]

    return (
        <div className="Product" >
            <h3>{title}</h3>
            <h3>{description[idx]}</h3>
            <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
        </div>
    )


}

export default Product;
