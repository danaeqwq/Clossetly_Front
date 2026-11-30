export default function obtenerUrlImagen(imagen) {
  if (!imagen) return "";

  const ruta = String(imagen).replace(/\\/g, "/");
  if (/^(https?:|data:|blob:)/i.test(ruta)) return ruta;

  const base = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
  const rutaRelativa = ruta.replace(/^\/+/, "");

  return base ? `${base}/${rutaRelativa}` : `/${rutaRelativa}`;
}
