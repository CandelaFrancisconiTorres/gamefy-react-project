import { createContext, useContext, useState } from "react";

export const CartContext = createContext();

export function useCart(){
    return useContext(CartContext);
}

function CartProvider({ children }) {
    const [carrito, setCarrito] = useState([]);

    function agregarAlCarrito(producto) {
        const existe = carrito.find(
            item => item.gameID === producto.gameID
        );
        if(existe){
            const nuevoCarrito = carrito.map(item =>
                item.gameID === producto.gameID
                    ? { ...item, cantidad: item.cantidad + 1 }
                    : item
            );
            setCarrito(nuevoCarrito);
        } else {
            setCarrito([
                ...carrito,
                {
                    ...producto,
                    cantidad: 1
                }
            ]);
        }
    }

    function eliminarDelCarrito(id){
        setCarrito(
            carrito.filter(item => item.gameID !== id)
        );
    }

    function vaciarCarrito(){
        setCarrito([]);
    }

    const carritoCount = carrito.reduce(
        (acc, item) => acc + item.cantidad,
        0
    );
    return(
        <CartContext.Provider
            value={{
                carrito,
                agregarAlCarrito,
                eliminarDelCarrito,
                vaciarCarrito,
                carritoCount
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;