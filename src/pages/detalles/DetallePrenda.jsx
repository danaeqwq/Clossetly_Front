import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import "./DetallePrenda.css";
import "../../styles/variables.css";
import "../../styles/global.css";
import Ropa from "../../assets/Ropa__ejemplo.jpg";
import Etiqueta from "../../assets/etiqueta.svg";
import obtenerUrlImagen from "../../utils/obtenerUrlImagen";
import api from "../../config/axios";

export default function DetallePrenda() {
    const [, params] = useRoute("/detalles/prenda/:id");
    const id = params.id;
    const [prenda, setPrenda] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");
        api.get(`/api/prendas/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then((res) => {
                setPrenda(res.data.prenda);
            })
            .catch((error) => {
                console.error(error);
                setError("No se encontraron los datos de la prenda.");
            })
            .finally(() => {
                setCargando(false);
            });

    }, [id]);

    if (cargando) {
        return (
            <main className="DetallePrenda">
                <p>Cargando prenda...</p>
            </main>
        );
    }

    if (error || !prenda) {
        return (
            <main className="DetallePrenda">
                <p>{error || "No se encontraron los datos de la prenda."}</p>
            </main>
        );
    }

    const imagen = prenda.imagen
        ? obtenerUrlImagen(prenda.imagen)
        : Ropa;

    return (
        <main className="DetallePrenda">
            <section
                className="DetallePrenda__principal"
                aria-label="Detalle de la prenda"
            >
                <article className="DetallePrenda__ficha">
                    <div className="DetallePrenda__imagenMarco">
                        <img src={imagen} alt={prenda.nombre} />
                    </div>

                    <div className="DetallePrenda__informacion">
                        <h1>{prenda.nombre}</h1>

                        <div className="DetallePrenda__privacidad">
                            <strong>Privacidad</strong>
                            <span>
                                {Number(prenda.privacidad) === 1
                                    ? "Pública"
                                    : "Privada"}
                            </span>
                            <span
                                className="DetallePrenda__interruptor"
                                aria-label="Privacidad"
                            />
                        </div>

                        <dl className="DetallePrenda__datos">
                            <div>
                                <dt>
                                    <span className="material-symbols-outlined DetallePrenda__iconoGoogle">
                                        calendar_today
                                    </span>
                                    Temporada
                                </dt>
                                <dd>{prenda.temporada || "Sin especificar"}</dd>
                            </div>

                            <div>
                                <dt>
                                    <span className="material-symbols-outlined DetallePrenda__iconoGoogle">
                                        apparel
                                    </span>
                                    Tipo prenda
                                </dt>
                                <dd>{prenda.categoria || "Sin especificar"}</dd>
                            </div>

                            <div className="DetallePrenda__estilos">
                                <dt>
                                    <img
                                        src={Etiqueta}
                                        alt=""
                                        className="DetallePrenda__icono"
                                    />
                                    Estilos:
                                </dt>
                                <dd>
                                    {prenda.estilos?.length > 0
                                        ? prenda.estilos.map((estilo) => (
                                            <span key={estilo}>{estilo}</span>
                                        ))
                                        : <span>Sin estilos</span>}
                                </dd>
                            </div>

                            <div className="DetallePrenda__datoEstado">
                                <dt>
                                    <span className="material-symbols-outlined DetallePrenda__iconoGoogle">
                                        volunteer_activism
                                    </span>
                                    Estado
                                </dt>
                                <dd>{prenda.estado || "Sin especificar"}</dd>
                            </div>

                            <div className="DetallePrenda__datoGenero">
                                <dt>
                                    <span className="material-symbols-outlined DetallePrenda__iconoGoogle">
                                        person
                                    </span>
                                    Género
                                </dt>
                                <dd>{prenda.genero || "Sin especificar"}</dd>
                            </div>
                        </dl>
                    </div>
                </article>

                <aside className="DetallePrenda__panel">
                    <h2>Datos de prenda</h2>

                    <fieldset className="DetallePrenda__colores">
                        <legend>Colores:</legend>
                        <label aria-label={prenda.color || "Color"}>
                            <input
                                type="radio"
                                name="color-prenda"
                                defaultChecked
                            />
                            <span
                                style={{
                                    backgroundColor: prenda.codigoColor || "#cccccc"
                                }}
                            />
                        </label>
                    </fieldset>

                    <fieldset className="DetallePrenda__talles">
                        <legend>Talles:</legend>
                        <label>
                            <input
                                type="radio"
                                name="talle-prenda"
                                defaultChecked
                            />
                            <span>{prenda.talle || "Sin talle"}</span>
                        </label>
                    </fieldset>
                </aside>
            </section>
        </main>
    );
}