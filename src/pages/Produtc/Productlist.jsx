

import { useState, useEffect } from "react";

const Productlist = () => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log("🚀 Se ejecuta el useEffect - Componente montado");
        
        const fetchProducts = async () => {
            try {
                console.log("📡 Iniciando petición a la API...");
                setLoading(true);
                const response = await fetch("https://fakestoreapi.com/products");
                
                if (!response.ok) {
                    throw new Error("Error al cargar los productos");
                }
                
                const data = await response.json();
                console.log("✅ Productos cargados exitosamente:", data.length, "productos");
                setProducts(data);
                setError("");
            } catch (err) {
                console.error("❌ Error al cargar productos:", err.message);
                setError(err.message);
                setProducts([]);
            } finally {
                console.log("🏁 Petición completada - loading = false");
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return <div>Cargando productos...</div>;
    }

    return (
        <div>
            <h1>Lista de Productos</h1>
            {error && <p style={{color: 'red'}}>Error: {error}</p>}
            
            {products.length === 0 && !error ? (
                <p>No hay productos disponibles</p>
            ) : (
                <ul>
                    {products.map((product) => (
                        <li key={product.id} style={{marginBottom: '10px'}}>
                            <strong>{product.title}</strong> - ${product.price}
                            <br />
                            <small>{product.category}</small>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Productlist;


