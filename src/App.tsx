import { useState } from 'react'
import { FormularioProducto } from './componentes/FormularioProducto'
import { ListaPaginada } from './componentes/ListaPaginada'
import { ListaProductos } from './componentes/ListaProductos'

type Vista = 'inventario' | 'paginada'

function App() {
  const [vista, setVista] = useState<Vista>('inventario')

  return (
    <>
      <header className="encabezado">
        <div className="contenedor">
          <h1>MiniStock</h1>
          <p>Sistema de inventario con Cloud Firestore</p>
        </div>
      </header>
      <main className="contenedor">
        <nav className="vistas" aria-label="Vistas">
          <button type="button" aria-pressed={vista === 'inventario'} onClick={() => setVista('inventario')}>
            Inventario en tiempo real
          </button>
          <button type="button" aria-pressed={vista === 'paginada'} onClick={() => setVista('paginada')}>
            Listado paginado
          </button>
        </nav>
        {vista === 'inventario' ? (
          <div className="panel">
            <FormularioProducto />
            <ListaProductos />
          </div>
        ) : (
          <ListaPaginada />
        )}
      </main>
    </>
  )
}

export default App
