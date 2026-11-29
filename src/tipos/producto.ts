export const CATEGORIAS = ['Tecnología', 'Hogar', 'Oficina'] as const

// En Firestore se guarda como un campo de tipo Map dentro del producto.
export interface Proveedor {
  nombre: string
  ciudad: string
}

// Estructura de un documento de la colección "productos".
export interface Producto {
  nombre: string
  categoria: string
  precio: number
  stock: number
  proveedor?: Proveedor
}

// Valores tal como los entrega el formulario, antes de validarlos.
export interface DatosFormulario {
  nombre: string
  categoria: string
  precio: string
  stock: string
  proveedorNombre: string
  proveedorCiudad: string
}
