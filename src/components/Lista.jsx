import { useState } from "react";

function Lista() {

    const [nomi, setNomi] = useState([]);
    const [newNomi, setNewNomi] = useState("");



    const addNomi = e => {
        e.preventDefault();
        setNomi([...nomi, newNomi]);
    }

    const addLista = e => {
        setNewNomi(e.target.value)
    }

    const removeNomi = i => {
        const nomiEl = [...nomi];
        nomiEl.splice(i, 1);
        setNomi(nomiEl)
    }



    return (
        <>
            <form onSubmit={addNomi}>
                <input
                    type="text"
                    value={newNomi}
                    onChange={addLista} />
                <button>Invia</button>


            </form>

            <ul>
                {nomi.map((nomi, i) => (
                    <li key={i}>
                        <span>{nomi}</span>

                        <button onClick={() => removeNomi(i)}>
                            elimina
                        </button>



                    </li>
                ))}
            </ul>

        </>
    )
}





export default Lista