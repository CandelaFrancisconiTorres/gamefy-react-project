import { useCart } from "../context/CartContext";

function CartWidget({cantidad}){
    const { carritoCount } = useCart();

    return(
        <div className="carrito-icono">
            <img
                src="/images/cart-icon.png"
                alt="carrito"
            />
            {carritoCount > 0 && (
                <span className="badge-carrito">
                    {carritoCount}
                </span>
            )}
        </div>
    );
}

export default CartWidget;