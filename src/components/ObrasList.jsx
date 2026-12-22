import { useState } from "react";

function ObrasList() {
    const [obras, setObras] = useState([]);
    const [artistas, setArtistas] = useState([]);

    return(
        <div>
            <h2>Listado de obras</h2>
        </div>
    );
}