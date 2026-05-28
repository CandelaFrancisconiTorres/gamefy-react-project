import CartWidget from "./CartWidget";

function Header({carrito, abrirCarrito}){
    return(
        <header className="site-header">
                <span className="logo">Gamefy</span>
                <div onClick={abrirCarrito}>
                    <CartWidget cantidad={carrito.length}/>
                </div>
        </header>
    );
}

export default Header;