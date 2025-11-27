import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { Producto } from "../../types/producto";
import { ProductCard } from "../ui/ProductCard";
import "./FeaturedProducts.css"; // Crea este archivo para los estilos

interface FeaturedProductsProps {
  productos: Producto[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ productos }) => {
  const destacados = productos.filter((p) => p.destacado);
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  // Calcula cuántos productos mostrar según el tamaño de pantalla
  const getVisibleCount = () => {
    if (window.innerWidth >= 1200) return 5;
    if (window.innerWidth >= 900) return 4;
    if (window.innerWidth >= 600) return 2.5;
    return 1.2;
  };

  const [visibleCount, setVisibleCount] = useState(getVisibleCount());

  React.useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // GSAP animación al mover el slider
  useGSAP(
    () => {
      if (trackRef.current) {
        gsap.to(trackRef.current, {
          x: `-${(index * 100) / visibleCount}%`,
          duration: 0.5,
          ease: "power2.out",
        });
      }
    },
    { dependencies: [index, visibleCount] }
  );

  const maxIndex = Math.max(0, destacados.length - Math.floor(visibleCount));

  const next = () => setIndex((prev) => (prev < maxIndex ? prev + 1 : prev));
  const prev = () => setIndex((prev) => (prev > 0 ? prev - 1 : prev));

  if (destacados.length === 0) return null;

  return (
    <section className="featured-products-section">
      <h2 className="text-center text-2xl font-bold mb-6">Productos Destacados</h2>
      <div className="slider-container">
        <button className="slider-btn" onClick={prev} disabled={index === 0}>
          {"<"}
        </button>
        <div className="slider-viewport">
          <div className="slider-track" ref={trackRef}>
            {destacados.map((producto) => (
              <div
                className="slider-item"
                key={producto.id}
                style={{ flex: `0 0 ${100 / visibleCount}%` }}
              >
                <ProductCard product={producto} />
              </div>
            ))}
          </div>
        </div>
        <button
          className="slider-btn"
          onClick={next}
          disabled={index === maxIndex}
        >
          {">"}
        </button>
      </div>
    </section>
  );
};

export default FeaturedProducts;