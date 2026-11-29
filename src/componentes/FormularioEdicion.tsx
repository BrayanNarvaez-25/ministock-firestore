import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import { actualizarProducto } from '../servicios/productoServicio'
import type { DatosFormulario, ProductoGuardado } from '../tipos/producto'
import { validarProducto } from '../utilidades/validarProducto'
import { CamposProducto } from './CamposProducto'

interface Props {
  producto: ProductoGuardado
  alGuardar: () => void
  alCancelar: () => void
}

export function FormularioEdicion({ producto, alGuardar, alCancelar }: Props) {
  // El formulario parte de los valores actuales del documento.
  const [datos, setDatos] = useState<DatosFormulario>({
    nombre: producto.nombre,
    categoria: producto.categoria,
    precio: String(producto.precio),
    stock: String(producto.stock),
    proveedorNombre: '',
    proveedorCiudad: '',
  })
  const [errores, setErrores] = useState<string[]>([])
  const [guardando, setGuardando] = useState(false)

  function cambiarCampo(evento: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = evento.target
    setDatos((anteriores) => ({ ...anteriores, [name]: value }))
  }

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault()

    const erroresEncontrados = validarProducto(datos)
    setErrores(erroresEncontrados)
    if (erroresEncontrados.length > 0) return

    setGuardando(true)
    try {
      await actualizarProducto(producto.id, {
        nombre: datos.nombre.trim(),
        categoria: datos.categoria,
        precio: Number(datos.precio),
        stock: Number(datos.stock),
      })
      alGuardar()
    } catch (error) {
      console.error(error)
      setErrores(['No se pudo guardar el cambio. Revisa la conexión e inténtalo otra vez.'])
      setGuardando(false)
    }
  }

  return (
    <form onSubmit={enviar} noValidate aria-label="Editar producto">
      <h3>Editar producto</h3>
      <p>ID del documento: {producto.id}</p>
      <CamposProducto datos={datos} alCambiar={cambiarCampo} />
      <button type="submit" disabled={guardando}>
        {guardando ? 'Guardando...' : 'Guardar cambios'}
      </button>
      <button type="button" onClick={alCancelar} disabled={guardando}>
        Cancelar
      </button>
      {errores.length > 0 && (
        <ul className="errores" role="alert">
          {errores.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </form>
  )
}
