import { useEffect, useState } from 'react'
import { eliminarProducto, obtenerProducto, obtenerProductos } from '../servicios/productoServicio'
import type { ProductoGuardado } from '../tipos/producto'
import { FormularioEdicion } from './FormularioEdicion'

interface Props {
  // Cambia cada vez que hay que volver a consultar Firestore.
  version: number
  alModificar: () => void
}

export function ListaProductos({ version, alModificar }: Props) {
  const [productos, setProductos] = useState<ProductoGuardado[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [enEdicion, setEnEdicion] = useState<ProductoGuardado | null>(null)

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

  // Lee el documento otra vez para editar sus valores actuales.
  async function editar(id: string) {
    try {
      setEnEdicion(await obtenerProducto(id))
      setError('')
    } catch (causa) {
      console.error(causa)
      setError('No se pudo abrir el producto para editarlo.')
    }
  }

  async function eliminar(producto: ProductoGuardado) {
    if (!window.confirm(`¿Eliminar el producto "${producto.nombre}"?`)) return

    try {
      await eliminarProducto(producto.id)
      if (enEdicion?.id === producto.id) setEnEdicion(null)
      alModificar()
    } catch (causa) {
      console.error(causa)
      setError('No se pudo eliminar el producto.')
    }
  }

  function terminarEdicion() {
    setEnEdicion(null)
    alModificar()
  }

  return (
    <section>
      <h2>Productos</h2>
      {error && (
        <p className="errores" role="alert">
          {error}
        </p>
      )}
      {enEdicion && (
        <FormularioEdicion
          key={enEdicion.id}
          producto={enEdicion}
          alGuardar={terminarEdicion}
          alCancelar={() => setEnEdicion(null)}
        />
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
              <th>Acciones</th>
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
                <td>
                  <button type="button" onClick={() => editar(producto.id)}>
                    Editar
                  </button>{' '}
                  <button type="button" onClick={() => eliminar(producto)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
