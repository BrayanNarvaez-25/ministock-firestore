import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import type { Producto, ProductoGuardado } from '../tipos/producto'

const coleccionProductos = collection(db, 'productos')

// Firestore crea la colección al guardar su primer documento.
export async function registrarProducto(producto: Producto): Promise<string> {
  const documento = await addDoc(coleccionProductos, producto)
  return documento.id
}

export async function obtenerProductos(): Promise<ProductoGuardado[]> {
  const resultado = await getDocs(query(coleccionProductos, orderBy('nombre')))
  return resultado.docs.map((documento) => ({
    ...(documento.data() as Producto),
    id: documento.id,
  }))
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
