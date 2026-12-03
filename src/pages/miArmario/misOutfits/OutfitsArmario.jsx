
import { useState, useEffect } from "react";
import api from "../../../config/axios";
import Alert from "../../../componentes/Alert/Alert";
import TarjetaOutfit from "../../../componentes/tarjetaOutfit/TarjetaOutfit";
import CrearOutfit from "../misPrendas/mi modales/crear oufit/CrearOutfit";
import "./OutfitsArmario.css";
import "../misPublicaciones/modales/eliminarPublicacion/EliminarPublicacion.css";

export default function OutfitsArmario() {
    const token = localStorage.getItem("token");

    const [outfits, setOutfits] = useState([]);
    const [prendasDisponibles, setPrendasDisponibles] = useState([]);

    const [menuAbiertoId, setMenuAbiertoId] = useState(null);
    const [outfitAEliminar, setOutfitAEliminar] = useState(null);
    const [outfitEnEdicion, setOutfitEnEdicion] = useState(null);

    const cargarDatos = () => {
        const config = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        };

        Promise.all([
            api.get("/api/outfits", config),
            api.get("/api/prendas", config),
        ])
            .then(([respuestaOutfits, respuestaPrendas]) => {
                setOutfits(respuestaOutfits.data.outfits || []);
                setPrendasDisponibles(
                    respuestaPrendas.data.prendas || []
                );
            })
            .catch(error => {
                console.error("Error al obtener los datos:", error);
            });
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const obtenerDatosOutfit = datos => ({
        nombre: datos.nombre,
        descripcion: datos.descripcion,
        privacidad: datos.privacidad ? 1 : 0,
        temporada: datos.temporada,
        ocasion: datos.ocasion,
        genero: datos.genero,
        prendas: datos.prendas.map(prenda => Number(prenda.id)),
    });
    
    const editarOutfit = datos => {
        const datosBackend = obtenerDatosOutfit(datos);
        const id = outfitEnEdicion.id;
        api.put(
            `/api/outfits/${id}`,
            datosBackend,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        )
            .then(() => {
                cargarDatos();
                setOutfitEnEdicion(null);
            })
            .catch(error => {
                console.error("Error al modificar el outfit:", error);
            });
    };

    const eliminarOutfit = id => {
        api.delete(
            `/api/outfits/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        )
            .then(() => {
                cargarDatos();
            })
            .catch(error => {
                console.error("Error al eliminar el outfit:", error);
            });
    };

    return (
        <>
            <section
                className="MiArmario__outfits"
                aria-label="Mis outfits"
            >
                {outfits.map(outfit => (
                    <div
                        className={`MiArmario__outfit${
                            menuAbiertoId === outfit.id
                                ? " MiArmario__outfit--menuAbierto"
                                : ""
                        }`}
                        key={outfit.id}
                    >
                        <TarjetaOutfit outfit={outfit} />

                        <button
                            className="MiArmario__outfitMas"
                            type="button"
                            aria-label={`Más opciones para ${outfit.nombre || "outfit"}`}
                            aria-expanded={menuAbiertoId === outfit.id}
                            onClick={() =>
                                setMenuAbiertoId(actual =>
                                    actual === outfit.id ? null : outfit.id
                                )
                            }
                        >
                            <span aria-hidden="true">⋯</span>
                        </button>

                        <div
                            className="MiArmario__outfitMenu"
                            role="menu"
                            hidden={menuAbiertoId !== outfit.id}
                        >
                            <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                    setOutfitEnEdicion(outfit);
                                    setMenuAbiertoId(null);
                                }}
                            >
                                <span
                                    className="material-symbols-outlined"
                                    aria-hidden="true"
                                >
                                    edit
                                </span>
                                Modificar
                            </button>

                            <button
                                className="MiArmario__outfitEliminar"
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                    setOutfitAEliminar(outfit);
                                    setMenuAbiertoId(null);
                                }}
                            >
                                <span
                                    className="material-symbols-outlined"
                                    aria-hidden="true"
                                >
                                    delete_outline
                                </span>
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </section>

            {/* MODIFICAR OUTFIT */}
            {outfitEnEdicion && (
                <CrearOutfit
                    key={outfitEnEdicion.id}
                    prendas={outfitEnEdicion.prendas}
                    prendasDisponibles={prendasDisponibles}
                    outfit={outfitEnEdicion}
                    onGuardar={editarOutfit}
                    onClose={() => setOutfitEnEdicion(null)}
                />
            )}

            {/* ELIMINAR OUTFIT */}
            {outfitAEliminar && (
                <div className="EliminarPublicacion">
                    <Alert
                        titulo={
                            <>
                                <span
                                    className="material-symbols-outlined EliminarPublicacion__icono"
                                    aria-hidden="true"
                                >
                                    delete
                                </span>
                                Eliminar outfit
                            </>
                        }
                        mensaje={`¿Estás segura de que querés eliminar «${outfitAEliminar.nombre || "este outfit"}»?`}
                        textoBoton=""
                    />

                    <div
                        className="EliminarPublicacion__acciones"
                        aria-label="Confirmar eliminación"
                    >
                        <button
                            className="EliminarPublicacion__boton EliminarPublicacion__boton--venta"
                            type="button"
                            onClick={() => {
                                eliminarOutfit(outfitAEliminar.id);
                                setOutfitAEliminar(null);
                            }}
                        >
                            Eliminar
                        </button>

                        <button
                            className="EliminarPublicacion__boton EliminarPublicacion__boton--cancelar"
                            type="button"
                            onClick={() => setOutfitAEliminar(null)}
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
