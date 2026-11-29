import { useEffect, useState } from 'react'
import { obtenerPagina, type Cursor, type PaginaProductos } from '../servicios/productoServicio'

export function ListaPaginada() {
  const [cursores, setCursores] = useState<(Cursor | null)[]>([null])
  const [pagina, setPagina] = useState<PaginaProductos | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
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
    <section className="tarjeta">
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
          <div className="tabla">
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
                    <td>
                      <span className={producto.stock === 0 ? 'stock agotado' : 'stock'}>{producto.stock}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
      <nav className="paginacion" aria-label="Paginación">
        <button type="button" className="secundario" onClick={irAnterior} disabled={cargando || cursores.length === 1}>
          Anterior
        </button>
        <span>Página {cursores.length}</span>
        <button type="button" className="secundario" onClick={irSiguiente} disabled={cargando || !pagina?.haySiguiente}>
          Siguiente
        </button>
      </nav>
    </section>
  )
}
