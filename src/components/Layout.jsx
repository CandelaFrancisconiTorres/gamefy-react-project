import { useState } from "react";

import Header from "./Header";
import NavBar from "./NavBar";
import Footer from "./Footer";

import { useCart } from "../context/CartContext";

function Layout({children}){
    const [mostrarCarrito, setMostrarCarrito] = useState(false);
    const {carrito, eliminarDelCarrito, vaciarCarrito} = useCart();

    return(
        <div className="app-container">
            <Header
                carrito={carrito}
                abrirCarrito={() => setMostrarCarrito(true)}
            />

            <NavBar />

            {children}

            {/* OVERLAY */}
            {mostrarCarrito && (
                <div
                    className="overlay"
                    onClick={() => setMostrarCarrito(false)}
                ></div>
            )}

            {/* PANEL CARRITO */}
            <aside className={`carrito-panel ${mostrarCarrito ? "activo" : ""}`}>

                <div className="carrito-header">
                    <h2>Tu carrito</h2>

                    <button
                        onClick={() => setMostrarCarrito(false)}
                    >
                        ✕
                    </button>
                </div>

                <div className="carrito-body">

                    {carrito.length === 0 ? (
                        <p>El carrito está vacío</p>
                    ) : (
                        carrito.map(item => (
                            <div
                                key={item.dealID}
                                className="carrito-item-horizontal"
                            >
                                <img
                                    src={item.thumb}
                                    alt={item.title}
                                />

                                <div className="carrito-textos">
                                    <p>{item.title}</p>
                                    <p className="precio">
                                        USD {item.salePrice}
                                    </p>

                                    {item.normalPrice !== item.salePrice && (
                                    <p className="precio-anterior">
                                        USD {item.normalPrice}
                                    </p>
                                    )}

                                    <p>
                                        Cantidad: {item.cantidad}
                                    </p>

                                    <button
                                        className="btn-eliminar"
                                        onClick={() =>
                                            eliminarDelCarrito(item.dealID)
                                        }
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        ))
                    )}

                </div>

                {carrito.length > 0 && (
                    <button
                        className="btn-vaciar"
                        onClick={vaciarCarrito}
                    >
                        Vaciar carrito
                    </button>
                )}
            </aside>

            <Footer />
        </div>
    );
}

export default Layout;