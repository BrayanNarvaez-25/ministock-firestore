import { useEffect, useState } from 'react'
import { eliminarProducto, escucharProductos, obtenerProducto } from '../servicios/productoServicio'
import type { ProductoGuardado } from '../tipos/producto'
import { FormularioEdicion } from './FormularioEdicion'

export function ListaProductos() {
  const [productos, setProductos] = useState<ProductoGuardado[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [enEdicion, setEnEdicion] = useState<ProductoGuardado | null>(null)

  const [soloDisponibles, setSoloDisponibles] = useState(false)

  useEffect(() => {
    const cancelarSuscripcion = escucharProductos(
      soloDisponibles,
      (resultado) => {
        setProductos(resultado)
        setError('')
        setCargando(false)
      },
      (causa) => {
        console.error(causa)
        setProductos([])
        setError('No se pudieron cargar los productos. Revisa la consola del navegador.')
        setCargando(false)
      },
    )

    return cancelarSuscripcion
  }, [soloDisponibles])

  function cambiarFiltro(activado: boolean) {
    setCargando(true)
    setSoloDisponibles(activado)
  }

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
    } catch (causa) {
      console.error(causa)
      setError('No se pudo eliminar el producto.')
    }
  }

  return (
    <section className="tarjeta">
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
          alGuardar={() => setEnEdicion(null)}
          alCancelar={() => setEnEdicion(null)}
        />
      )}
      {cargando ? (
        <p>Cargando...</p>
      ) : productos.length === 0 ? (
        !error && <p>{soloDisponibles ? 'Ningún producto cumple el filtro.' : 'No hay productos registrados.'}</p>
      ) : (
        <div className="tabla">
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
                  <td>
                    <span className={producto.stock === 0 ? 'stock agotado' : 'stock'}>{producto.stock}</span>
                  </td>
                  <td>
                    {producto.proveedor
                      ? `${producto.proveedor.nombre} (${producto.proveedor.ciudad})`
                      : '—'}
                  </td>
                  <td className="acciones">
                    <button type="button" className="secundario" onClick={() => editar(producto.id)}>
                      Editar
                    </button>
                    <button type="button" className="peligro" onClick={() => eliminar(producto)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
