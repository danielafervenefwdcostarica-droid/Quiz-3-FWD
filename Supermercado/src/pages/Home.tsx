
import { useState } from "react";
import ProductCarousel from "../components/ProductCarousel";


function Home() {
    const [index, setIndex] = useState(0);

    const slides = [
        {
            img: "/img/gasocias.jpg",
            titulo: "Refrescos",
            texto: "Encuentra tus refrescos favoritos a precios increíbles"
        },
        {
            img: "/img/frutas.jpg",
            titulo: "Frutas",
            texto: "Frescas y listas para consumir"
        },
        {
            img: "/img/higine.jpg",
            titulo: "Higine",
            texto: "Productos de calidad para tu hogar"
        },
        {
            img: "/img/limpieza.jpg",
            titulo: "Limpieza",
            texto: "Productos de calidad para tu hogar"
        },
        {
            img: "/img/snacks.jpg",
            titulo: "Snacks",
            texto: "Snacks para todos los gustos"
        },
        {
            img: "/img/lacteos.jpg",
            titulo: "Lacteos",
            texto: "Lacteos frescos y de calidad"
        },
        {
            img: "/img/carnes.jpg",
            titulo: "Carnes",
            texto: "Carnes frescas y de calidad"
        }
    ];

    const siguiente = () => {
        setIndex((index + 1) % slides.length);
    };

    const anterior = () => {
        setIndex((index - 1 + slides.length) % slides.length);
    };

    return (
        <div className="home-content">
            <div className="container">
                <h1>Supermercado Online Danille</h1>
                <p>Bienvenido a nuestro sistema.</p>

                <h2 className="section-title">Categorías</h2>
                <div className="carrusel">
                    <button className="btn" onClick={anterior}>◀</button>
                    <div className="slide">
                        <img src={slides[index].img} alt="imagen" />
                        <div className="texto">
                            <h3>{slides[index].titulo}</h3>
                            <p>{slides[index].texto}</p>
                        </div>
                    </div>
                    <button className="btn" onClick={siguiente}>▶</button>
                </div>
            </div>

            <div className="products-section">
                <h2 className="section-title">Productos</h2>
                <ProductCarousel />
            </div>
        </div>
    );
}




export default Home;
