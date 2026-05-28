import { useContext } from "react";

import { CartContext } from "../context/CartContext";

function Carrito() {
    const {
        carrito,
        eliminarDelCarrito,
        vaciarCarrito
    } = useContext(CartContext);

    return (
        <main>
            <h1>Carrito</h1>

            {carrito.length === 0 ? (
                <p>El carrito está vacío</p>
            ) : (
                <>
                    <div className="carrito-lista">

                        {carrito.map(item => (
                            <div
                                key={item.dealID}
                                className="carrito-item-horizontal"
                            >

                                <img
                                    src={item.thumb}
                                    alt={item.title}
                                />

                                <div className="carrito-info">
                                    <div className="carrito-textos">
                                        <h3>{item.title}</h3>

                                        <p>
                                            Savings: {item.savings?.slice(0, 5)}%
                                        </p>
                                        
                                        <p>
                                            Cantidad: {item.cantidad}
                                        </p>

                                        
                                        <div className="precios">

                                            <span className="precio">
                                                USD {item.salePrice}
                                            </span>

                                            {item.normalPrice !== item.salePrice && (
                                                <span className="precio-anterior">
                                                    USD {item.normalPrice}
                                                </span>
                                            )}

                                        </div>

                                        <button
                                            onClick={() =>
                                                eliminarDelCarrito(item.dealID)
                                            }
                                        >
                                            Eliminar
                                        </button>

                                    </div>
                                </div>

                            </div>
                        ))}

                    </div>

                    <button className="btn-vaciar" onClick={vaciarCarrito}>
                        Vaciar carrito
                    </button>
                </>
            )}
        </main>
    );
}

export default Carrito;