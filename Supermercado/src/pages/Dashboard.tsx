import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type Product = {
    id: string;
    name: string;
    price: number;
};

function Dashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:3000/products")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    const deleteProduct = async (id:string) => {
        await fetch(`http://localhost:3000/products/${id}`, {
            method: "DELETE"
        });
        setProducts(products.filter(p => p.id !== id));
    };

    return (
        <div className="container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>Dashboard Admin</h2>
                <button onClick={() => navigate("/login")} style={{ padding: "5px 10px", cursor: "pointer" }}>Cerrar Sesión</button>
            </div>

            {products.map(p => (
                <div className="product-card" key={p.id}>
                    <span>{p.name} - ₡{p.price}</span>
                    <button onClick={() => deleteProduct(p.id)}>Eliminar</button>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;