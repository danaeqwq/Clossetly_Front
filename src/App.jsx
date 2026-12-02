
import { useState } from "react";
import { Route, Switch, Redirect } from "wouter";

import Header from "./componentes/header/Header";
import Footer from "./componentes/footer/Footer";
import NavBar from "./componentes/nav/Nav";
import Carrito from "./componentes/carrito/Carrito";

import Admin from "./pages/admin/Admin";
import Boutique from "./pages/boutique/Boutique";
import Explorar from "./pages/explorar/Explorar";
import MiCuenta from "./pages/miCuenta/Micuenta";
import GuiaTalle from "./pages/guiaTalle/GuiaTalle";
import MiArmario from "./pages/miArmario/MiArmario";
import PropuestaDeIntercambio from "./pages/propuesta de intercambio/PropuestaDeIntercambio";
import Terminos from "./pages/terminos/Terminos";
import PreguntasFrecuentes from "./pages/preguntasFrecuentes/preguntaAbierta/PreguntaAbierta";
import Registro from "./pages/registro/Registro";
import DetallePrenda from "./pages/detalles/DetallePrenda";
import DetalleVenta from "./pages/detalles/detalleVenta/DetalleVenta";
import DetalleInter from "./pages/detalles/detalleInter/DetalleInter";
import DetalleOutfit from "./pages/detalles/detalleOutfit/DetalleOutfit";
import Login from "./pages/login/Login";
import OlvidarContraseña from "./pages/olvidarContraseña/olvidarContraseña";
import VerificarCodigo from "./pages/verificarCode/verificarCode";
import TestInicial from "./pages/testInicial/testInicial";
import GestionDeUsuario from "./pages/admin/gestionDeUsuario/GestionDeUsuario";
import GestionPublicaciones from "./pages/admin/gestionPublicaciones/GestionPublicaciones";
import GestionSeccionPendiente from "./pages/admin/GestionSeccionPendiente";
import EditarPerfil from "./pages/miCuenta/editarPerfil/EditarPerfil";
import EditarEstilos from "./pages/miCuenta/editarEstilos/EditarEstilos";

export default function App() {
    const [panelActivo, setPanelActivo] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [usuario, setUsuario] = useState(() => {
        const usuarioGuardado = localStorage.getItem("usuario");
        const token = localStorage.getItem("token");
        return usuarioGuardado && token
            ? JSON.parse(usuarioGuardado)
            : null;
    });
    return (
        <>
            {usuario && (
                <>
                    <Header
                        busqueda={busqueda}
                        setBusqueda={setBusqueda}
                        onAbrirFiltros={() =>
                            setPanelActivo(
                                panelActivo === "filtros" ? null : "filtros"
                            )
                        }
                        onAlternarCarrito={() =>
                            setPanelActivo(
                                panelActivo === "carrito" ? null : "carrito"
                            )
                        }
                    />
                    <NavBar />
                </>
            )}
            <main>
                <Switch>
                    <Route path="/">
                        {usuario ? <Redirect to="/boutique" />
                            : <Login setUsuario={setUsuario} />}
                    </Route>

                    <Route path="/registro">
                        {usuario
                            ? <Redirect to="/boutique" />
                            : <Registro />}
                    </Route>

                    <Route path="/olvidar-contraseña">
                        <OlvidarContraseña />
                    </Route>

                    <Route path="/verificar-codigo">
                        <VerificarCodigo />
                    </Route>

                    <Route path="/test-preferencias">
                        {localStorage.getItem("idUsuario")
                            ? <TestInicial />
                            : <Redirect to="/boutique" />}
                    </Route>

                    {usuario ? (
                        <>
                            <Route path="/admin">
                                <Admin />
                            </Route>

                            <Route path="/admin/usuarios">
                                <GestionDeUsuario />
                            </Route>

                            <Route path="/admin/gestion-publicaciones">
                                <GestionPublicaciones />
                            </Route>

                            <Route path="/admin/:seccion">
                                {(params) => (
                                    <GestionSeccionPendiente
                                        seccion={params.seccion}
                                    />
                                )}
                            </Route>

                            <Route path="/boutique">
                                <Boutique
                                    busqueda={busqueda}
                                    filtrosAbiertos={panelActivo === "filtros"}
                                    onCerrarFiltros={() => setPanelActivo(null)}
                                />
                            </Route>

                            <Route path="/explorar">
                                <Explorar />
                            </Route>

                            <Route path="/mi-cuenta">
                                <MiCuenta />
                            </Route>

                            <Route path="/guia-talle">
                                <GuiaTalle />
                            </Route>

                            <Route path="/armario">
                                <MiArmario />
                            </Route>

                            <Route path="/preguntas-frecuentes">
                                <PreguntasFrecuentes />
                            </Route>

                            <Route path="/propuesta-intercambio">
                                <PropuestaDeIntercambio />
                            </Route>

                            <Route path="/terminos-y-condiciones">
                                <Terminos />
                            </Route>

                            <Route path="/detalles/prenda/:id">
                                <DetallePrenda />
                            </Route>

                            <Route path="/detalles/outfit/:id">
                                {(params) => (
                                    <DetalleOutfit id={params.id} />
                                )}
                            </Route>

                            <Route path="/detalles/venta/:id">
                                {(params) => (
                                    <DetalleVenta id={params.id} />
                                )}
                            </Route>

                            <Route path="/detalles/intercambio/:id">
                                {(params) => (
                                    <DetalleInter id={params.id} />
                                )}
                            </Route>

                            <Route path="/editar-perfil">
                                <EditarPerfil setUsuario={setUsuario} />
                            </Route>

                            <Route path="/editar-estilos">
                                <EditarEstilos />
                            </Route>

                            <Route>
                                <Redirect to="/boutique" />
                            </Route>
                        </>
                    ) : (
                        <Route>
                            <Redirect to="/" />
                        </Route>
                    )}
                </Switch>
            </main>

            {usuario && panelActivo === "carrito" && (
                <Carrito onCerrar={() => setPanelActivo(null)} />
            )}
            {usuario && <Footer />}
        </>
    );
}
