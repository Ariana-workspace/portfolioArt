import "./Presentacion.css" ;
export default function Presentacion(){
    return (
        <div className="container-presentacion">
            <div className="texto">
                <h3 className="cuadrado-1ero">MUESTRA COLECTIVA</h3>
                <div className="titulo">
                    <h1 className="text-green anton">PORTAFOLIO</h1>
                    <h1 className="text-white anton">DE ARTE</h1>
                </div>
                <p className="text-white subtitulo">Tres artistas, una muestra colectiva de arte</p>

            </div>
            <div className="container-imagen">
                <img src="/icons/ejemplo.png"/>
            </div>
        </div>
    );
}