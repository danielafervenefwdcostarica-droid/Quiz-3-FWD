import { useEffect, useState, useRef } from "react";
import { productService } from "../services/productService";

function ProductCarousel() {
    const [products, setProducts] = useState([]);
    const [showToast, setShowToast] = useState(false);
    const [lastProduct, setLastProduct] = useState("");
    const carouselRef = useRef(null);

    useEffect(() => {
        productService.getProducts()
            .then(data => setProducts(data))
            .catch(error => console.error("Error fetching products:", error));
    }, []);

    const scroll = (direction) => {
        if (carouselRef.current) {
            const { scrollLeft, clientWidth } = carouselRef.current;
            const scrollAmount = clientWidth * 0.8;
            const scrollTo = direction === "left"
                ? scrollLeft - scrollAmount
                : scrollLeft + scrollAmount;

            carouselRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    };

    const agregarProducto = (name) => {
        setLastProduct(name);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
    };

    return (
        <div className="product-carousel-wrapper">
            <button className="scroll-btn prev" onClick={() => scroll("left")}>◀</button>

            <div className="carousel" ref={carouselRef}>
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <img src={product.image} alt={product.name} />
                        <h3>{product.name}</h3>
                        <p className="price">₡ {product.price}</p>
                        <button onClick={() => agregarProducto(product.name)}>Agregar 🛒</button>
                    </div>
                ))}
            </div>

            <button className="scroll-btn next" onClick={() => scroll("right")}>▶</button>

            {showToast && (
                <div className="toast-simulator">
                    {lastProduct} añadido al carrito
                </div>
            )}
        </div>
    );
}

export default ProductCarousel;