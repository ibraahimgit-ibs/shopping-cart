import { useEffect, useState } from "react";
import useShop from "../ShopContex";

const Product = ({ id, name, urlImage, price }) => {

    const { addToCart, removeFromCart, products } = useShop();
    const [isInCart, setIsInCart] = useState(false);

    const product = { id, name, urlImage, price }

    useEffect(() => {
        const isCart = products.filter((pro) => pro.id === product.id);
        if (isCart.length > 0) {
            setIsInCart(true);
        } else {
            setIsInCart(false);
        }
    }, [product.id, products]);

    const handleAddToCart = () => {
        if (isInCart) {
            removeFromCart(product);
        } else {
            addToCart(product);
        }
    };

    return (
        <div className="card"

            style={{
                minHeight: "100%", background: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url(${urlImage})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
            }}
        >
            <div className="info">
                <span>{name}</span>
                <span>${price}</span>
            </div>
            <button className={`btn ${isInCart ? "btn-secondary" : "btn-primary"}`}
                onClick={handleAddToCart}
            >
                {isInCart ? "-" : "+"}
            </button>
        </div>
    );
};

export default Product; 