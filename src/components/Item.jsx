import { useCart } from "../context/CartContext";

function Item({producto}){
    const {agregarAlCarrito} = useCart();

    return(
        <div className="card">
            <img
                src={producto.thumb}
                alt={producto.title}
                className="card-img"
            />

            <div className="card-body">
                <h5 className="card-title">
                    {producto.title}
                </h5>

                <h5 className="card-rate"> 
                    Rating {producto.dealRating}
                </h5>

                <p className="precio">
                    USD ${producto.salePrice}
                </p>

                {producto.normalPrice !== producto.salePrice && (
                        <span className="precio-anterior">
                            USD {producto.normalPrice}
                        </span>
                    )}

                <button
                    onClick={() => agregarAlCarrito(producto)}
                >
                    Agregar al carrito
                </button>
            </div>
        </div>
    );
}

export default Item;