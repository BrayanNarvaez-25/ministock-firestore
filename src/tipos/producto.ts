export const CATEGORIAS = ['Tecnología', 'Hogar', 'Oficina'] as const

export interface Proveedor {
  nombre: string
  ciudad: string
}

export interface Producto {
  nombre: string
  categoria: string
  precio: number
  stock: number
  proveedor?: Proveedor
}

export interface ProductoGuardado extends Producto {
  id: string
}

export interface DatosFormulario {
  nombre: string
  categoria: string
  precio: string
  stock: string
  proveedorNombre: string
  proveedorCiudad: string
}
