import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";

function Productos(){
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        fetch("https://www.cheapshark.com/api/1.0/deals?storeID=1&pageSize=12")
        .then(res => res.json())
        .then(data => setProductos(data));
    }, []);

    return(
        <main>
            <h1 className="section-title">Games</h1>

            <ItemList productos={productos}/>
        </main>
    );
}

export default Productos;