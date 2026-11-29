import { addDoc, collection } from 'firebase/firestore'
import { db } from '../firebase'
import type { Producto } from '../tipos/producto'

const coleccionProductos = collection(db, 'productos')

// Firestore crea la colección al guardar su primer documento.
export async function registrarProducto(producto: Producto): Promise<string> {
  const documento = await addDoc(coleccionProductos, producto)
  return documento.id
}
