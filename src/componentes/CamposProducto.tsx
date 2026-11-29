import type { ChangeEvent } from 'react'
import { CATEGORIAS, type DatosFormulario } from '../tipos/producto'

interface Props {
  datos: DatosFormulario
  alCambiar: (evento: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
}

// Campos comunes de los formularios de registro y edición.
export function CamposProducto({ datos, alCambiar }: Props) {
  return (
    <>
      <label>
        Nombre
        <input name="nombre" value={datos.nombre} onChange={alCambiar} />
      </label>
      <label>
        Categoría
        <select name="categoria" value={datos.categoria} onChange={alCambiar}>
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
        <input name="precio" type="number" min="0" step="0.01" value={datos.precio} onChange={alCambiar} />
      </label>
      <label>
        Stock
        <input name="stock" type="number" min="0" step="1" value={datos.stock} onChange={alCambiar} />
      </label>
    </>
  )
}
