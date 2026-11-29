import { useEffect, useState } from 'react'
import { obtenerPagina, type Cursor, type PaginaProductos } from '../servicios/productoServicio'

export function ListaPaginada() {
  // Un cursor por cada página visitada; el último corresponde a la página actual.
  // La primera página no tiene cursor.
  const [cursores, setCursores] = useState<(Cursor | null)[]>([null])
  const [pagina, setPagina] = useState<PaginaProductos | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Evita que una respuesta antigua reemplace a una más reciente.
    let vigente = true

    obtenerPagina(cursores[cursores.length - 1])
      .then((resultado) => {
        if (!vigente) return
        setPagina(resultado)
        setError('')
      })
      .catch((causa) => {
        console.error(causa)
        if (!vigente) return
        setPagina(null)
        setError('No se pudo cargar la página.')
      })
      .finally(() => {
        if (vigente) setCargando(false)
      })

    return () => {
      vigente = false
    }
  }, [cursores])

  function irSiguiente() {
    if (!pagina?.ultimo) return
    setCargando(true)
    setCursores([...cursores, pagina.ultimo])
  }

  function irAnterior() {
    setCargando(true)
    setCursores(cursores.slice(0, -1))
  }

  return (
    <section>
      <h2>Productos por página</h2>
      {error && (
        <p className="errores" role="alert">
          {error}
        </p>
      )}
      {cargando ? (
        <p>Cargando...</p>
      ) : pagina && pagina.productos.length === 0 ? (
        <p>No hay productos en esta página.</p>
      ) : (
        pagina && (
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {pagina.productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.nombre}</td>
                  <td>{producto.categoria}</td>
                  <td>${producto.precio}</td>
                  <td>{producto.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}
      <nav className="paginacion" aria-label="Paginación">
        <button type="button" onClick={irAnterior} disabled={cargando || cursores.length === 1}>
          Anterior
        </button>
        <span>Página {cursores.length}</span>
        <button type="button" onClick={irSiguiente} disabled={cargando || !pagina?.haySiguiente}>
          Siguiente
        </button>
      </nav>
    </section>
  )
}
