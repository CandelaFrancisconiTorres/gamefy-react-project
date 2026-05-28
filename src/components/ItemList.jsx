import Item from "./Item";

function ItemList({ productos}) {
    return(
        <section className="cards-container">
            {productos.map(producto => (
                <Item
                    key={producto.gameID}
                    producto={producto}
                />
            ))}
        </section>
    );
}

export default ItemList;