import { addDoc, collection, getDocs, orderBy, query } from 'firebase/firestore'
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
