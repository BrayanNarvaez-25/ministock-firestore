import { useEffect, useState } from 'react'
import { obtenerProductos } from '../servicios/productoServicio'
import type { ProductoGuardado } from '../tipos/producto'

interface Props {
  // Cambia cada vez que hay que volver a consultar Firestore.
  version: number
}

export function ListaProductos({ version }: Props) {
  const [productos, setProductos] = useState<ProductoGuardado[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Evita que una respuesta antigua reemplace a una más reciente.
    let vigente = true

    obtenerProductos()
      .then((resultado) => {
        if (!vigente) return
        setProductos(resultado)
        setError('')
      })
      .catch((causa) => {
        console.error(causa)
        if (vigente) setError('No se pudieron cargar los productos.')
      })
      .finally(() => {
        if (vigente) setCargando(false)
      })

    return () => {
      vigente = false
    }
  }, [version])

  return (
    <section>
      <h2>Productos</h2>
      {error && (
        <p className="errores" role="alert">
          {error}
        </p>
      )}
      {cargando ? (
        <p>Cargando...</p>
      ) : productos.length === 0 ? (
        <p>No hay productos registrados.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Proveedor</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>{producto.categoria}</td>
                <td>${producto.precio}</td>
                <td>{producto.stock}</td>
                <td>
                  {producto.proveedor
                    ? `${producto.proveedor.nombre} (${producto.proveedor.ciudad})`
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
