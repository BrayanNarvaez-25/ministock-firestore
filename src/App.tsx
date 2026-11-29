import { useState } from 'react'
import { FormularioProducto } from './componentes/FormularioProducto'
import { ListaPaginada } from './componentes/ListaPaginada'
import { ListaProductos } from './componentes/ListaProductos'

type Vista = 'inventario' | 'paginada'

function App() {
  const [vista, setVista] = useState<Vista>('inventario')

  return (
    <main>
      <h1>MiniStock</h1>
      <p>Sistema de inventario con Cloud Firestore</p>
      <nav className="vistas" aria-label="Vistas">
        <button type="button" aria-pressed={vista === 'inventario'} onClick={() => setVista('inventario')}>
          Inventario en tiempo real
        </button>
        <button type="button" aria-pressed={vista === 'paginada'} onClick={() => setVista('paginada')}>
          Listado paginado
        </button>
      </nav>
      {/* Al cambiar de vista se desmonta el listado en tiempo real y cancela su suscripción. */}
      {vista === 'inventario' ? (
        <>
          <FormularioProducto />
          <ListaProductos />
        </>
      ) : (
        <ListaPaginada />
      )}
    </main>
  )
}

export default App
