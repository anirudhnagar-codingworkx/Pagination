import {type Product} from "../types/types"

type props = {
    product: Product
}

export default function ProductCard({product}:props){
    return(
    <div className="Product-container">
        <h1 className="product-title">
            {product.title}
        </h1>
        <div className="image-container">
            <img src={product.thumbnail} alt="product-image" />
        </div>
        <h2 className="product-price">
            ${product.price}
        </h2>
        <p>Type: {product.category}</p>
        <p>Rating: {product.rating}</p>
        <p className="description">
            {product.description}
        </p>
    </div>);
}
