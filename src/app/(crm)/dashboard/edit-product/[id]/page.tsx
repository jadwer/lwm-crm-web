"use client";
import { Product } from "@/lib/interfaces";
import EditProductTemplate from "./editProduct.html";
import { useProducts } from "@/hooks/products";
import { useEffect, useState } from "react";

const EditProductPage = ({ params }: { params: { id: number } }) => {
  const { id } = params;
  console.log("🔍 EditProductPage - ID recibido:", id);
  
  const [producto, setProducto] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { getProduct } = useProducts();

  useEffect(() => {
    console.log("🔍 useEffect ejecutándose con ID:", id);
    
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setProducto(null); // ✅ Limpia el estado anterior
        
        await getProduct({ id, setProducto });
        setLoading(false);
      } catch (err) {
        console.error("❌ Error en fetchProduct:", err);
        setError("Error al cargar el producto");
        setLoading(false);
      }
    };
    
    fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  console.log("🔍 Estado actual - Loading:", loading, "Producto:", producto, "Error:", error);

  if (loading) {
    return <div>Cargando producto...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!producto || !producto.id) {
    return <div>Producto no encontrado</div>;
  }

  return <EditProductTemplate producto={producto} />;
};

export default EditProductPage;
