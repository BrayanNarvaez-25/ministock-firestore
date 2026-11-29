import { useEffect, useState } from 'react'
import {
  eliminarProducto,
  obtenerProducto,
  obtenerProductos,
  obtenerTecnologiaConStock,
} from '../servicios/productoServicio'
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

  const [soloDisponibles, setSoloDisponibles] = useState(false)

  useEffect(() => {
    // Evita que una respuesta antigua reemplace a una más reciente.
    let vigente = true
    const consulta = soloDisponibles ? obtenerTecnologiaConStock() : obtenerProductos()

    consulta
      .then((resultado) => {
        if (!vigente) return
        setProductos(resultado)
        setError('')
      })
      .catch((causa) => {
        // Si falta un índice, este mensaje incluye el enlace para crearlo.
        console.error(causa)
        if (!vigente) return
        setProductos([])
        setError('No se pudieron cargar los productos. Revisa la consola del navegador.')
      })
      .finally(() => {
        if (vigente) setCargando(false)
      })

    return () => {
      vigente = false
    }
  }, [version, soloDisponibles])

  function cambiarFiltro(activado: boolean) {
    setCargando(true)
    setSoloDisponibles(activado)
  }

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
      <label className="filtro">
        <input
          type="checkbox"
          checked={soloDisponibles}
          onChange={(evento) => cambiarFiltro(evento.target.checked)}
        />
        Solo Tecnología con stock disponible (ordenados por stock)
      </label>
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
        !error && <p>{soloDisponibles ? 'Ningún producto cumple el filtro.' : 'No hay productos registrados.'}</p>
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
