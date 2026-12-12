import Wyper from "../components/Escenas/Wyper";
import Indice from "../components/Indice/Indice";
import Navegador from "../components/Navegador/Navegador";
import Presentacion from "../components/Presentacion/Presentacion";
import "./Portafolio.css"
export default function Portfolio(){
    return (
        <div className="container-portfolio">
            <Navegador/>
            <Presentacion/>
            <Indice/>
            <Wyper/>
        </div>
    )
    ;
}