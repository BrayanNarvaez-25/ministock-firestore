import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  updateDoc,
  where,
  type Query,
} from 'firebase/firestore'
import { db } from '../firebase'
import type { Producto, ProductoGuardado } from '../tipos/producto'

const coleccionProductos = collection(db, 'productos')

async function consultar(consulta: Query): Promise<ProductoGuardado[]> {
  const resultado = await getDocs(consulta)
  return resultado.docs.map((documento) => ({
    ...(documento.data() as Producto),
    id: documento.id,
  }))
}

// Firestore crea la colección al guardar su primer documento.
export async function registrarProducto(producto: Producto): Promise<string> {
  const documento = await addDoc(coleccionProductos, producto)
  return documento.id
}

export function obtenerProductos(): Promise<ProductoGuardado[]> {
  return consultar(query(coleccionProductos, orderBy('nombre')))
}

// Firestore filtra y ordena en el servidor. Requiere un índice compuesto (categoria, stock).
export function obtenerTecnologiaConStock(): Promise<ProductoGuardado[]> {
  return consultar(
    query(
      coleccionProductos,
      where('categoria', '==', 'Tecnología'),
      where('stock', '>', 0),
      orderBy('stock', 'asc'),
    ),
  )
}

export async function obtenerProducto(id: string): Promise<ProductoGuardado> {
  const documento = await getDoc(doc(coleccionProductos, id))
  if (!documento.exists()) {
    throw new Error('El producto ya no existe.')
  }
  return { ...(documento.data() as Producto), id: documento.id }
}

// updateDoc modifica solo los campos enviados: el Map del proveedor se conserva.
export async function actualizarProducto(id: string, cambios: Omit<Producto, 'proveedor'>): Promise<void> {
  await updateDoc(doc(coleccionProductos, id), { ...cambios })
}

export async function eliminarProducto(id: string): Promise<void> {
  await deleteDoc(doc(coleccionProductos, id))
}
