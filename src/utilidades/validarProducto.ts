import type { DatosFormulario } from '../tipos/producto'

// Devuelve la lista de errores; si está vacía, los datos se pueden guardar.
export function validarProducto(datos: DatosFormulario): string[] {
  const errores: string[] = []
  const precio = Number(datos.precio)
  const stock = Number(datos.stock)

  if (datos.nombre.trim() === '') {
    errores.push('El nombre es obligatorio.')
  }
  if (datos.categoria === '') {
    errores.push('Selecciona una categoría.')
  }
  // Number('') es 0, por eso se comprueba primero que el campo no esté vacío.
  if (datos.precio.trim() === '' || !Number.isFinite(precio) || precio < 0) {
    errores.push('El precio debe ser un número igual o mayor que cero.')
  }
  if (datos.stock.trim() === '' || !Number.isInteger(stock) || stock < 0) {
    errores.push('El stock debe ser un número entero igual o mayor que cero.')
  }
  // El proveedor es opcional, pero no puede quedar a medias.
  if ((datos.proveedorNombre.trim() === '') !== (datos.proveedorCiudad.trim() === '')) {
    errores.push('Completa el nombre y la ciudad del proveedor, o deja ambos vacíos.')
  }

  return errores
}
