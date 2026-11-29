export const CATEGORIAS = ['Tecnología', 'Hogar', 'Oficina'] as const

// Estructura de un documento de la colección "productos".
export interface Producto {
  nombre: string
  categoria: string
  precio: number
  stock: number
}

// Valores tal como los entrega el formulario, antes de validarlos.
export interface DatosFormulario {
  nombre: string
  categoria: string
  precio: string
  stock: string
}
