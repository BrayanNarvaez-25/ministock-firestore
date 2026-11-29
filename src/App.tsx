import { FormularioProducto } from './componentes/FormularioProducto'
import { ListaProductos } from './componentes/ListaProductos'

function App() {
  return (
    <main>
      <h1>MiniStock</h1>
      <p>Sistema de inventario con Cloud Firestore</p>
      <FormularioProducto />
      <ListaProductos />
    </main>
  )
}

export default App
