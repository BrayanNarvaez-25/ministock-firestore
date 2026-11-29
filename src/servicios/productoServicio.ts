import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter,
  updateDoc,
  where,
  type DocumentData,
  type QueryDocumentSnapshot,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from '../firebase'
import type { Producto, ProductoGuardado } from '../tipos/producto'

const coleccionProductos = collection(db, 'productos')

export async function registrarProducto(producto: Producto): Promise<string> {
  const documento = await addDoc(coleccionProductos, producto)
  return documento.id
}

export function escucharProductos(
  soloDisponibles: boolean,
  alRecibir: (productos: ProductoGuardado[]) => void,
  alFallar: (error: Error) => void,
): Unsubscribe {
  const consulta = soloDisponibles
    ? query(
        coleccionProductos,
        where('categoria', '==', 'Tecnología'),
        where('stock', '>', 0),
        orderBy('stock', 'asc'),
      )
    : query(coleccionProductos, orderBy('nombre'))

  return onSnapshot(
    consulta,
    (resultado) => {
      alRecibir(
        resultado.docs.map((documento) => ({
          ...(documento.data() as Producto),
          id: documento.id,
        })),
      )
    },
    alFallar,
  )
}

export async function obtenerProducto(id: string): Promise<ProductoGuardado> {
  const documento = await getDoc(doc(coleccionProductos, id))
  if (!documento.exists()) {
    throw new Error('El producto ya no existe.')
  }
  return { ...(documento.data() as Producto), id: documento.id }
}

export async function actualizarProducto(id: string, cambios: Omit<Producto, 'proveedor'>): Promise<void> {
  await updateDoc(doc(coleccionProductos, id), { ...cambios })
}

export async function eliminarProducto(id: string): Promise<void> {
  await deleteDoc(doc(coleccionProductos, id))
}

export const PRODUCTOS_POR_PAGINA = 5

export type Cursor = QueryDocumentSnapshot<DocumentData>

export interface PaginaProductos {
  productos: ProductoGuardado[]
  ultimo: Cursor | null
  haySiguiente: boolean
}

export async function obtenerPagina(cursor: Cursor | null): Promise<PaginaProductos> {
  const ordenada = query(coleccionProductos, orderBy('nombre'))
  const consulta = cursor
    ? query(ordenada, startAfter(cursor), limit(PRODUCTOS_POR_PAGINA))
    : query(ordenada, limit(PRODUCTOS_POR_PAGINA))

  const resultado = await getDocs(consulta)
  const ultimo = resultado.docs.at(-1) ?? null

  const haySiguiente =
    ultimo !== null &&
    resultado.size === PRODUCTOS_POR_PAGINA &&
    !(await getDocs(query(ordenada, startAfter(ultimo), limit(1)))).empty

  return {
    productos: resultado.docs.map((documento) => ({
      ...(documento.data() as Producto),
      id: documento.id,
    })),
    ultimo,
    haySiguiente,
  }
}
