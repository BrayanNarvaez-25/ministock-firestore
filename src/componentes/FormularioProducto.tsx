import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import { registrarProducto } from '../servicios/productoServicio'
import { CATEGORIAS, type DatosFormulario } from '../tipos/producto'
import { validarProducto } from '../utilidades/validarProducto'

const FORMULARIO_VACIO: DatosFormulario = {
  nombre: '',
  categoria: '',
  precio: '',
  stock: '',
  proveedorNombre: '',
  proveedorCiudad: '',
}

interface Props {
  alRegistrar: () => void
}

export function FormularioProducto({ alRegistrar }: Props) {
  const [datos, setDatos] = useState(FORMULARIO_VACIO)
  const [errores, setErrores] = useState<string[]>([])
  const [mensaje, setMensaje] = useState('')
  const [guardando, setGuardando] = useState(false)

  function cambiarCampo(evento: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = evento.target
    setDatos((anteriores) => ({ ...anteriores, [name]: value }))
  }

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault()
    setMensaje('')

    const erroresEncontrados = validarProducto(datos)
    setErrores(erroresEncontrados)
    if (erroresEncontrados.length > 0) return

    const proveedor = {
      nombre: datos.proveedorNombre.trim(),
      ciudad: datos.proveedorCiudad.trim(),
    }

    setGuardando(true)
    try {
      const id = await registrarProducto({
        nombre: datos.nombre.trim(),
        categoria: datos.categoria,
        precio: Number(datos.precio),
        stock: Number(datos.stock),
        // Firestore no admite undefined: el Map solo se agrega si hay proveedor.
        ...(proveedor.nombre !== '' && { proveedor }),
      })
      setMensaje(`Producto registrado correctamente. ID: ${id}`)
      setDatos(FORMULARIO_VACIO)
      alRegistrar()
    } catch (error) {
      console.error(error)
      setErrores(['No se pudo registrar el producto. Revisa la conexión e inténtalo otra vez.'])
    } finally {
      setGuardando(false)
    }
  }

  return (
    <section>
      <h2>Registrar producto</h2>
      {/* noValidate: los mensajes de error los muestra la aplicación. */}
      <form onSubmit={enviar} noValidate>
        <label>
          Nombre
          <input name="nombre" value={datos.nombre} onChange={cambiarCampo} />
        </label>
        <label>
          Categoría
          <select name="categoria" value={datos.categoria} onChange={cambiarCampo}>
            <option value="">Selecciona una categoría</option>
            {CATEGORIAS.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
        </label>
        <label>
          Precio
          <input name="precio" type="number" min="0" step="0.01" value={datos.precio} onChange={cambiarCampo} />
        </label>
        <label>
          Stock
          <input name="stock" type="number" min="0" step="1" value={datos.stock} onChange={cambiarCampo} />
        </label>
        <fieldset>
          <legend>Proveedor (opcional)</legend>
          <label>
            Nombre del proveedor
            <input name="proveedorNombre" value={datos.proveedorNombre} onChange={cambiarCampo} />
          </label>
          <label>
            Ciudad del proveedor
            <input name="proveedorCiudad" value={datos.proveedorCiudad} onChange={cambiarCampo} />
          </label>
        </fieldset>
        <button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Registrar'}
        </button>
      </form>

      {errores.length > 0 && (
        <ul className="errores" role="alert">
          {errores.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
      {mensaje && (
        <p className="exito" role="status">
          {mensaje}
        </p>
      )}
    </section>
  )
}
