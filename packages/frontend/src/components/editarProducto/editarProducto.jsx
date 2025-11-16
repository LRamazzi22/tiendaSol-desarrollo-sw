import { useEffect, useState } from "react";
import { fetchOneProducto } from "../../api/productoApi"
import { useNavigate, useParams } from "react-router-dom";
import { useSesion } from "../context/SesionContext";
import ProductoDetailSkeleton from "../../productoDetail/productoDetailSkeleton";

const EditarProducto = () => {
    // Variables de uso general
    const { id } = useParams();
    const [loadingProducto, setLoadingProducto] = useState(false);
    const [producto, setProducto] = useState();
    const [error, setError] = useState(false);
    const navigate = useNavigate();

    // verificamos que el usuario sea dueño del producto
    const { usuario } = useSesion();
    const userId = usuario?.id || usuario?.sub;

    useEffect(() => {
        setLoadingProducto(true);
        setError(null);
        setProducto(null);
    
        const cargarProductoPrincipal = async () => {
                try {
                    const data = await fetchOneProducto(id);
                    if (!data) {
                        setError("Producto no encontrado");
                        return;
                    }  
                    setProducto(data);
                    const productoPropioValue = data.vendedor === userId;
                    if( !productoPropioValue )
                    {
                        navigate(`/productos/${id}`); // De no ser dueño, lo echamos al producto normal -> POR EL MOMENTO LO DEJAMOS ASÍ, MÁS ADELANTE PODEMOS DEJAR UN AVISO ESPECÍFICO
                    }
                } catch (err) {
                    console.error("Error cargando producto:", err);
                    setError("No se pudo cargar el producto.");
                } finally {
                    setLoadingProducto(false); 
                }
            };
        cargarProductoPrincipal();
    }, [id]); 
    
    if (error) {
        return (
            <div className="producto-detail-container">
                <div className="producto-header">
                    <h1>{error}</h1>
                    <p>Lo sentimos, no pudimos cargar la información. Inténtalo de nuevo.</p>
                </div>
            </div>
        );
    }   

    if (loadingProducto) {
        return <ProductoDetailSkeleton />;
    }

    return (
        <h1> Hola que hace</h1>
    )

}

export default EditarProducto