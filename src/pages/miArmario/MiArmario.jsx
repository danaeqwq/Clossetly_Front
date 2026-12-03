
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import "./miArmario.css";
import "../../styles/variables.css";
import Select from "../../componentes/select/Select";
import PublicacionesArmario from "./misPublicaciones/PublicacionesArmario";
import PrendasArmario from "./misPrendas/PrendasArmario";
import OutfitsArmario from "./misOutfits/OutfitsArmario";
import Alert from "../../componentes/Alert/Alert";

const opcionesArmario = [
    { valor: "publicaciones", texto: "MIS PUBLICACIONES" },
    { valor: "prendas", texto: "MIS PRENDAS" },
    { valor: "outfits", texto: "MIS OUTFITS" },
];

export default function MiArmario() {
    const [location] = useLocation();

    const [seccionActiva, setSeccionActiva] = useState("publicaciones");
    const [abrirPropuestas, setAbrirPropuestas] = useState(false);

    const [accionesPrendas, setAccionesPrendas] = useState(null);
    const [outfitCreado, setOutfitCreado] = useState(false);

    useEffect(() => {
        const parametros = new URLSearchParams(location);
        const abrir = parametros.get("abrirPropuestas");
        if (abrir === "true") {
            setSeccionActiva("publicaciones");
        }
    }, [location]);

    const registrarPublicacion = () => {
        setSeccionActiva("publicaciones");
    };

    const registrarAccionesPrendas = acciones => {
        setAccionesPrendas(acciones);
    };

    return (
        <main className="MiArmario">
            <div className="MiArmario__barra">
                <Select
                    className="MiArmario__tabs"
                    opciones={opcionesArmario}
                    seleccionada={seccionActiva}
                    onChange={setSeccionActiva}
                />
                <div
                    className="MiArmario__accionesPrendas"
                    hidden={seccionActiva !== "prendas"}
                >
                    {accionesPrendas?.modoSeleccionOutfit ? (
                        <div
                            className="MiArmario__barraSeleccionOutfit"
                            role="region"
                            aria-label="Selección de prendas para outfit"
                        >
                            <span>
                                {accionesPrendas.cantidad}{" "}
                                {accionesPrendas.cantidad === 1
                                    ? "prenda seleccionada"
                                    : "prendas seleccionadas"}
                            </span>

                            <button
                                className="MiArmario__crearOutfit"
                                type="button"
                                disabled={accionesPrendas.cantidad < 2}
                                onClick={accionesPrendas.onCrearOutfit}
                            >
                                Crear outfit
                            </button>

                            <button
                                className="MiArmario__cancelarOutfit"
                                type="button"
                                onClick={accionesPrendas.onCancelar}
                            >
                                Cancelar
                            </button>
                        </div>
                    ) : (
                        <button
                            className="MiArmario__crearPrenda"
                            type="button"
                            onClick={accionesPrendas?.onAgregarPrendas}
                        >
                            + Agregar prendas
                        </button>
                    )}
                </div>
            </div>
            {seccionActiva === "publicaciones" && (
                <PublicacionesArmario
                    abrirPropuestas={abrirPropuestas}
                    onPropuestasAbiertas={() => setAbrirPropuestas(false)}
                />
            )}
            {seccionActiva === "prendas" && (
                <PrendasArmario
                        onPublicacionCreada={registrarPublicacion}
                        onAccionesChange={registrarAccionesPrendas}
                        onOutfitCreado={() => setOutfitCreado(true)}
                    />
            )}
            {seccionActiva === "outfits" && (
                <OutfitsArmario />
            )}
            {outfitCreado && (
                <Alert
                    titulo="¡Outfit creado!"
                    mensaje="Tu outfit se guardó correctamente."
                    textoBoton="Entendido"
                    onClick={() => setOutfitCreado(false)}
                />
            )}
        </main>
    );
}
